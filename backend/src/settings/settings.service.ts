import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Setting } from './setting.entity';

@Injectable()
export class SettingsService implements OnModuleInit {
  constructor(
    @InjectRepository(Setting)
    private settingsRepository: Repository<Setting>,
  ) {}

  // Ensure at least one settings row exists on startup
  async onModuleInit() {
    const count = await this.settingsRepository.count();
    if (count === 0) {
      const defaultSettings = this.settingsRepository.create({
        storeName: 'Pickalty',
        supportEmail: 'support@pickalty.com',
        phoneNumber: '06 12 34 56 78',
        address: '123 Rue de la Technologie, Casablanca, Maroc',
        description: 'At Pickalty, we believe transportation should be enjoyable, sustainable, and accessible. Our mission is to provide premium bicycles and electric bikes that combine innovation, comfort, and performance for every rider. Whether you\'re commuting through the city, exploring mountain trails, or enjoying weekend rides, Pickalty offers carefully selected models backed by expert service and reliable support.',
      });
      await this.settingsRepository.save(defaultSettings);
    }
  }

  async getSettings(): Promise<Setting> {
    const settings = await this.settingsRepository.findOne({ where: {} });
    if (!settings) {
      // This should ideally not happen because of onModuleInit, but handles the type error
      throw new Error('Settings not initialized');
    }
    return settings;
  }

  async updateSettings(data: Partial<Setting>): Promise<Setting> {
    const settings = await this.getSettings();
    Object.assign(settings, data);
    return this.settingsRepository.save(settings);
  }
}
