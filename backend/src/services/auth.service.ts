import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { UserRepository } from '../repositories/user.repository';
import { RegisterDto, LoginDto } from '../validators/auth.validator';
import { ConflictError, UnauthorizedError, NotFoundError } from '../utils/errors';
import { Role } from '../utils/enums';

const SALT_ROUNDS = 12;

const signAccessToken = (payload: { sub: string; email: string; role: Role }) =>
  jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_ACCESS_EXPIRY });

const signRefreshToken = (payload: { sub: string }) =>
  jwt.sign(payload, env.JWT_REFRESH_SECRET, { expiresIn: env.JWT_REFRESH_EXPIRY });

export const AuthService = {
  async register(dto: RegisterDto) {
    const existing = await UserRepository.findByEmail(dto.email);
    if (existing) {
      throw ConflictError('An account with this email already exists.');
    }

    const passwordHash = await bcrypt.hash(dto.password, SALT_ROUNDS);

    const user = await UserRepository.create({
      firstName: dto.firstName,
      lastName: dto.lastName,
      email: dto.email.toLowerCase(),
      passwordHash,
      phone: dto.phone,
    });

    const accessToken = signAccessToken({ sub: user.id, email: user.email, role: user.role });
    const refreshToken = signRefreshToken({ sub: user.id });

    await UserRepository.updateRefreshToken(user.id, refreshToken);

    return {
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
      accessToken,
      refreshToken,
    };
  },

  async login(dto: LoginDto) {
    const user = await UserRepository.findByEmailWithHash(dto.email.toLowerCase());
    if (!user) {
      throw UnauthorizedError('Invalid email or password.');
    }
    if (!user.isActive) {
      throw UnauthorizedError('Your account has been deactivated.');
    }

    const passwordMatch = await bcrypt.compare(dto.password, user.passwordHash);
    if (!passwordMatch) {
      throw UnauthorizedError('Invalid email or password.');
    }

    const accessToken = signAccessToken({ sub: user.id, email: user.email, role: user.role });
    const refreshToken = signRefreshToken({ sub: user.id });

    await UserRepository.updateRefreshToken(user.id, refreshToken);
    await UserRepository.updateLastLogin(user.id);

    return { accessToken, refreshToken, role: user.role };
  },

  async refreshTokens(token: string) {
    let decoded: { sub: string };
    try {
      decoded = jwt.verify(token, env.JWT_REFRESH_SECRET) as { sub: string };
    } catch {
      throw UnauthorizedError('Invalid or expired refresh token.');
    }

    const user = await UserRepository.findByEmail(''); // placeholder, use findById below
    const fullUser = await UserRepository.findById(decoded.sub);
    if (!fullUser) throw NotFoundError('User not found');

    const dbUser = await UserRepository.findByEmailWithHash(fullUser.email);
    if (!dbUser || dbUser.refreshToken !== token) {
      throw UnauthorizedError('Refresh token has been revoked.');
    }

    const accessToken = signAccessToken({ sub: dbUser.id, email: dbUser.email, role: dbUser.role });
    const newRefreshToken = signRefreshToken({ sub: dbUser.id });

    await UserRepository.updateRefreshToken(dbUser.id, newRefreshToken);

    return { accessToken, refreshToken: newRefreshToken };
  },

  async logout(userId: string) {
    await UserRepository.updateRefreshToken(userId, null);
  },

  async getMe(userId: string) {
    const user = await UserRepository.findById(userId);
    if (!user) throw NotFoundError('User not found');
    return user;
  },
};
