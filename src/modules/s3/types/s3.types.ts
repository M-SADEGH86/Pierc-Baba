import { FitEnum } from 'sharp';

export interface ResizeOptionType {
  width: number;
  height: number;
  quality: number;
  fit?: keyof FitEnum;
}

export interface UploadOptionType extends ResizeOptionType {
  folder: string;
  name: string;
}
