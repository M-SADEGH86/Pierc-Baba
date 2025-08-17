import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { CookieKeys } from 'src/common/enums/cookie-keys';

export const SwaggerConfig = (app: INestApplication): void => {
  const document = new DocumentBuilder()
    .setTitle('Pierc-Baba')
    .setDescription('Rest Full API for pierc-baba shoping')
    .setVersion('V 0.0.1')
    .addCookieAuth(CookieKeys.AccessToken)
    .build();
  const swaggerDocument = SwaggerModule.createDocument(app , document)
  SwaggerModule.setup("/api" , app , swaggerDocument)
};
