import { S3Client } from '@aws-sdk/client-s3';
import { Module } from '@nestjs/common';
import { S3Service } from './s3.service';

@Module({
  providers : [S3Service,S3Client],
  exports : [S3Service , S3Client]
})
export class S3Module {}
