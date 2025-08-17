import { PutObjectCommand, DeleteObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { BadRequestException, Injectable } from '@nestjs/common';
import { ResizeOptionType, UploadOptionType } from './types/s3.types';
import * as sharp from 'sharp';
import { S3Message } from './enums/s3-message';
import { v4 as uuid } from 'uuid';
@Injectable()
export class S3Service {
  // Configuration S3 Service
  constructor(private readonly S3: S3Client) {
    this.S3 = new S3Client({
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY,
        secretAccessKey: process.env.S3_SECRET_KEY,
      },
      region: 'default',
      endpoint: `https://${process.env.S3_ENDPOINT}`,
    });
  }
  // npm i --save sharp
  // resize image
  resize(image: Buffer, options: ResizeOptionType): Promise<Buffer> {
    const { width, height, quality, fit } = options;
    return sharp(image).resize(width, height, { fit }).png({ quality }).toBuffer();
  }
  // Upload Single File
  async singleUpload(image: Express.Multer.File, options: UploadOptionType) {
    const { S3_BUCKET_NAME, S3_ENDPOINT } = process.env;
    const { folder, height, name, quality, width, fit } = options;
    const Key: string = `${folder}/${name}-${uuid()}.png`;
    const Body = await this.resize(image.buffer, { width, height, quality, fit });
    const command = new PutObjectCommand({
      Bucket: S3_BUCKET_NAME,
      Key,
      Body,
    });
    try {
      const response = await this.S3.send(command);
      if (response.$metadata.httpStatusCode !== 200) {
        throw new BadRequestException(S3Message.UploadFailed);
      }
      return {
        url: `https://${S3_BUCKET_NAME}.${S3_ENDPOINT}/${Key}`,
        key: Key,
      };
    } catch (err) {
      throw new BadRequestException(S3Message.UploadFailed);
    }
  }
  // Delete Single File
  async deleteFile(key: string) {
    const { S3_BUCKET_NAME } = process.env;
    
    if (!key) {
      throw new BadRequestException('کلید فایل الزامی است');
    }

    const command = new DeleteObjectCommand({
      Bucket: S3_BUCKET_NAME,
      Key: key,
    });

    try {
      const response = await this.S3.send(command);
      if (response.$metadata.httpStatusCode !== 204) {
        throw new BadRequestException(S3Message.DeleteFailed);
      }
      return {
        message: 'فایل با موفقیت حذف شد',
        key: key,
      };
    } catch (err) {
      throw new BadRequestException(S3Message.DeleteFailed);
    }
  }
}
