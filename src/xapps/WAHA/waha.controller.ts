// waha.controller.ts
// -----------------------------------------------------------------------------
// AUTO-GENERATED CONTROLLER FILE.
// DO NOT modify the auto-generated endpoints below.
// For custom integration logic, extend the helper "performDiscordAction".
//
// Copyright (c) 2025 Smackcoders. All rights reserved.
// This file is subject to the Smackcoders Proprietary License.
// Unauthorized copying or distribution is strictly prohibited.
// -----------------------------------------------------------------------------

import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  Req,
  Res,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiSecurity,
  ApiResponse,
} from '@nestjs/swagger';
import { Request, Response } from 'express';
import axios, { Method } from 'axios';
import { HttpModule, HttpService } from '@nestjs/axios';
import * as crypto from 'crypto';
import { initializeDB } from '../../ormconfig';
import { Credentials } from '../../entities/Credentials';
import { CustomLogger } from '../../logger/custom.logger';
import { CredentialController } from 'src/credential/credential.controller';
import * as FormData from 'form-data';
import * as fs from 'fs';
import * as path from 'path';
import { url } from 'inspector';
import { Session } from 'inspector/promises';
import { fields } from './waha.config';

@Controller('waha')
export class WahaController {
  private logger = new CustomLogger();
  private credentialController = new CredentialController();

  public async initialize(credentialsId: string) {
    try {
      const connection = await initializeDB();
      const credRepository = await connection.getRepository(Credentials);
      const credentialsRepository = await credRepository.findOne({ where: { id: credentialsId } });
      const credentials = await credentialsRepository.authData;
      console.log(credentials)
      return {
        credentials: credentials
      }
    } catch (error) {
      console.log(error)
      throw new HttpException('Initialize Data faild', HttpStatus.INTERNAL_SERVER_ERROR)
    }
  }

  @Post('store')
  async storecredentials(@Body() data: any, @Res() res: Response) {
    try {
      const { protocol, host, name, authType, apiKey, session, port } = data;

      const baseUrl = `${protocol}://${host}:${port}`;
      const authData = {
        baseUrl: baseUrl,
        session: session,
        apiKey: apiKey
      }
      const requestbody = {
        name: name,
        type: authType,
        data: authData
      }
      let result;
      if (data.id) {
        result = await this.credentialController.updateCredentials(data.id, authData);
      } else {
        console.log('hello')
        result = await this.credentialController.createCredentials(requestbody, res)
      }
      console.log(result);
      if (!result) {
        console.log('create')
        throw new HttpException('Not store credentials', HttpStatus.INTERNAL_SERVER_ERROR)
      }

      return res.json(
        {
          credentialsId: data.id ? data.id : result.credentials.id
        }
      )


    } catch (error) {
      console.log(error)
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }



  /**
 * [AUTO-GENERATED] Endpoint for module "session" action "getmany".
 *  - Request Parameters (data): 
 * - credentialId: string
 * - data: object (data to update)
 * - Calls the integration helper "performWahaAction".
 * DO NOT modify the method signature.
 *  Example usage:
 * {
  "credentialId":"{{credentialId}}",
  "data":{
      "all":true
  }}
 */


  @Post('session/getmany')
  async getmanySession(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/sessions`;

      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );

      return res.json({
        message: `waha  session getmany executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in session/getmany:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "session" action "delete".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
* {
"credentialId":"{{credentialId}}",
"data":{ 
    "session":"default"
}}
*/
  @Post('session/delete')
  async deleteSession(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/sessions/${data.data.session}`;
      const result = await this.performWahaAction(
        url,
        'delete',
        'DELETE',
        data
      );
      return res.json({
        message: `waha  session delete executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in session/delete:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "session" action "getauthaccount".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
* {
"credentialId":"{{credentialId}}",
"data":{ 
  "session":"default"
}}
*/
  @Post('session/getauthaccount')
  async getauthaccount(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/sessions/${data.data.session}`;
      const result = await this.performWahaAction(
        url,
        'getauthaccount',
        'GET',
        data
      );
      return res.json({
        message: `waha  session getauthaccount executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in session/getauthaccount:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "session" action "create".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
* {
"credentialId":"{{credentialId}}",
"data":{
"data":{
"name": "default",  // ONLY CREATE FOR DEFAULT NAME
"start": true,
"config": {
"metadata": {
  "user.id": "123",
  "user.email": "email@example.com"
},
"proxy": null,
"debug": false,
"noweb": {
  "store": {
    "enabled": true,
    "fullSync": false
  }
},
"webhooks": [
  {
    "url": "https://webhook.site/11111111-1111-1111-1111-11111111",
    "events": [
      "message",
      "session.status"
    ],
    "hmac": null,
    "retries": null,
    "customHeaders": null
  }
]
}
}}}
*/

  @Post('session/create')
  async createSession(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/sessions`;
      const result = await this.performWahaAction(
        url,
        'create',
        'POST',
        data
      );
      return res.json({
        message: `waha  session create executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in session/create:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "session" action "update".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
* {
"credentialId":"{{credentialId}}",
 
"data":{
  "session":"default",
  "data":{
"start": true,
"config": {
"metadata": {
"user.id": "123",
"user.email": "selva@example.com"
},
"proxy": null,
"debug": false,
"noweb": {
"store": {
  "enabled": true,
  "fullSync": false
}
},
"webhooks": [
{
  "url": "https://webhook.site/11111111-1111-1111-1111-11111111",
  "events": [
    "message",
    "session.status"
  ],
  "hmac": null,
  "retries": null,
  "customHeaders": null
}
]
}
}}}
*/
  @Post('session/update')
  async updateSession(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/sessions/${data.data.session}`;
      const result = await this.performWahaAction(
        url,
        'update',
        'PUT',
        data
      );
      return res.json({
        message: `waha  session update executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in session/update:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "session" action "getinformation".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
* {
"credentialId":"{{credentialId}}",
"data":{ 
  "session":"default"
}}
*/

  @Post('session/getinformation')
  async getInformationSession(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/sessions/${data.data.session}`;

      const result = await this.performWahaAction(
        url,
        'getinformation',
        'GET',
        data
      );
      return res.json({
        message: `waha  session getinformation executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in session/getinformation:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }


  /**
* [AUTO-GENERATED] Endpoint for module "session" action "start".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
* {
"credentialId":"{{credentialId}}",
"data":{ 
  "session":"default"
}}
*/

  @Post('session/start')
  async startSession(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/sessions/${data.data.session}/start`;
      const result = await this.performWahaAction(
        url,
        'start',
        'POST',
        data
      );
      return res.json({
        message: `waha  session start executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in session/start:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "session" action "stop".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
* {
"credentialId":"{{credentialId}}",
"data":{ 
"session":"default"
}}
*/
  @Post('session/stop')
  async stopSession(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/sessions/${data.data.session}/stop`;

      const result = await this.performWahaAction(
        url,
        'stop',
        'POST',
        data
      );
      return res.json({
        message: `waha  session stop executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in session/stop:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "session" action "logout".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
* {
"credentialId":"{{credentialId}}",
"data":{ 
"session":"default"
}}
*/

  @Post('session/logout')
  async logoutSession(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/sessions/${data.data.session}/logout`;

      const result = await this.performWahaAction(
        url,
        'logout',
        'POST',
        data
      );
      return res.json({
        message: `waha  session logout executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in session/logout:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "session" action "restart".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
* {
"credentialId":"{{credentialId}}",
"data":{ 
"session":"default"
}}
*/

  @Post('session/restart')
  async restartSession(@Body() data: any, @Res() res: Response) {
    try {
      const url = `api/sessions/${data.data.session}/restart`;
      const result = await this.performWahaAction(
        url,
        'restart',
        'POST',
        data
      );
      return res.json({
        message: `waha  session restart executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in session/restart:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "auth" action "getqr".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
* {
"credentialId":"{{credentialId}}",
"data":{
"session":"default",
"data":{
"format":"image"
}}}
*/


  @Post('auth/getqr')
  async getQRcode(@Body() data: any, @Res() res: Response) {
    try {
      const url = `api/${data.data.session}/auth/qr`;

      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha  auth getqr executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in auth/getqr:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "auth" action "resquestcode".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
* {
"credentialId":"{{credentialId}}",
"data":{
"session":"default",
"data":{
"phoneNumber": "7448749858",
"method": "null"
}}}
*/

  @Post('auth/resquestcode')
  async requestCode(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/auth/request-code`;

      const result = await this.performWahaAction(
        url,
        'resquestcode',
        'POST',
        data
      );
      return res.json({
        message: `waha  auth resquestcode executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in auth/resquestcode:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }

  }


  /**
* [AUTO-GENERATED] Endpoint for module "profile" action "createname".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
* {
"credentialId":"{{credentialId}}",
"data":{
"session":"default",
"data":{
"name":"selva"
}
}}
*/
  @Post('profile/createname')
  async createProfileName(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/profile/name`;

      const result = await this.performWahaAction(
        url,
        'createname',
        'PUT',
        data
      );
      return res.json({
        message: `waha  profile createname executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in profile/createname:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "profile" action "get".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
* {
"credentialId":"{{credentialId}}",
"data":{
"session":"default",
"data":{
"name":"selva"
}
}}
*/

  @Post('profile/get')
  async getProfile(@Body() data: any, @Res() res: Response) {
    try {
      const url = `api/${data.data.session}/profile`;

      const result = await this.performWahaAction(
        url,
        'get',
        'GET',
        data
      );
      return res.json({
        message: `waha  profile get executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in profile/get:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "profile" action "status".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
*{
  "credentialId":"{{credentialId}}",
  "data":{
      "session":"default",
      "data":{
          "status": "🎉 Hey there! I am using WhatsApp 🎉"
      }
  }}
*/
  @Post('profile/status')
  async setStatusProfile(@Body() data: any, @Res() res: Response) {
    try {
      const url = `api/${data.data.session}/profile/status`;


      const result = await this.performWahaAction(
        url,
        'status',
        'PUT',
        data
      );
      return res.json({
        message: `waha  profile status executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in profile/status:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "screenshot" action "get".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
*{
"credentialId":"{{credentialId}}",
"data":{
    "data":{
    "session":"default"
    }
}}
*/
  @Post('screenshot/get')
  async getScreenshot(@Body() data: any, @Res() res: Response) {
    try {
      const url = `api/screenshot`;

      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha  screenshot get executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in screenshot/get:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chatting" action "sendtext".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
*{
"credentialId":"{{credentialId}}",
"data":{
  "data":{
        "chatId": "917448749858@c.us",
"reply_to": null,
"text": "Hi there!",
"linkPreview": true,
"linkPreviewHighQuality": false,
"session": "default"
  }
}}
*/

  @Post('chatting/sendtext')
  async sendText(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/sendText`;

      const result = await this.performWahaAction(
        url,
        'sendtext',
        'POST',
        data
      );
      return res.json({
        message: `waha  chatting sendtext executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in chatting/sendtext:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }


  /**
* [AUTO-GENERATED] Endpoint for module "chatting" action "sendseen".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
*{
"credentialId":"{{credentialId}}",
"data":{
  "data":{
        "chatId": "917448749858@c.us",
"messageId": ["true_917448749858@c.us_3EB0307A80C74E1A44C222_out"],
"participant": null,
"session": "default"
  }
}}
*/
  @Post('chatting/sendseen')
  async sendSeen(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/sendSeen`;

      const result = await this.performWahaAction(
        url,
        'sendseen',
        'POST',
        data
      );
      return res.json({
        message: `waha  chatting sendseen executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in chatting/sendseen:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chatting" action "starttyping".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
*{
"credentialId":"{{credentialId}}",
"data":{
"data":{
      "chatId": "917448749858@c.us",
"session": "default"
}
}}
*/
  @Post('chatting/starttyping')
  async startTyping(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/startTyping`;

      const result = await this.performWahaAction(
        url,
        'starttyping',
        'POST',
        data
      );
      return res.json({
        message: `waha  chatting starttyping executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in chatting/starttyping:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chatting" action "stoptyping".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
*{
"credentialId":"{{credentialId}}",
"data":{
"data":{
      "chatId": "917448749858@c.us",
"session": "default"
}
}}
*/

  @Post('chatting/stoptyping')
  async stopTyping(@Body() data: any, @Res() res: Response) {
    try {
      const url = `api/stopTyping`;
      const result = await this.performWahaAction(
        url,
        'stoptyping',
        'POST',
        data
      );
      return res.json({
        message: `waha  chatting stoptyping executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in chatting/stoptyping:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }


  /**
* [AUTO-GENERATED] Endpoint for module "chatting" action "updatereaction".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
*{
"credentialId":"{{credentialId}}",
"data":{
"data":{
   
"messageId": "true_917448749858@c.us_3EB0307A80C74E1A44C222_out",
    "reaction": "👍",
"session": "default"
}
}}
*/

  @Post('chatting/updatereaction')
  async updateReaction(@Body() data: any, @Res() res: Response) {
    try {
      const url = `api/reaction`;

      const result = await this.performWahaAction(
        url,
        'updatereaction',
        'PUT',
        data
      );
      return res.json({
        message: `waha  chatting updatereaction executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in chatting/updatereaction:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chatting" action "updatestar".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
*{
"credentialId":"{{credentialId}}",
"data":{
"data":{
  "chatId": "917448749858@c.us",
 
"messageId": "true_917448749858@c.us_3EB0307A80C74E1A44C222_out",
  "star": true,
"session": "default"
}
}}
*/

  @Post('chatting/updatestar')
  async updateStar(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/star`;
      const result = await this.performWahaAction(
        url,
        'updatestar',
        'PUT',
        data
      );
      return res.json({
        message: `waha  chatting updatestar executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in chatting/updatestar:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chatting" action "sendlocation".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
*{
"credentialId":"{{credentialId}}",
"data":{
"data":{
"chatId": "917448749858@c.us", 
"latitude": 38.8937255,
"longitude": -77.0969763,
"title": "Our office",
"reply_to": null,
"session": "default"
}
}}
*/

  @Post('chatting/sendlocation')
  async sendLocation(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/sendLocation`;
      const result = await this.performWahaAction(
        url,
        'sendlocation',
        'POST',
        data
      );
      return res.json({
        message: `waha  chatting sendlocation executed successfully`,
        result,
      });
    } catch (error) {
      this.logger.error(`Error in chatting/sendlocation:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "channels" action "getmany".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
*{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"data":{
"role":"SUBSCRIBER"
}
}}
*/
  @Post('channels/getmany')
  async getmanyChannel(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/channels`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha  channelgetmany executed successfully`,
        result,
      });


    } catch (error) {
      this.logger.error(`Error in channels/getmany:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "channels" action "get".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
*{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"Id":"120363217768376485@newsletter"
}}
*/

  @Post('channels/get')
  async getChannel(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/channels`;
      const result = await this.performWahaAction(
        url,
        'getchannel',
        'GET',
        data
      );
      return res.json({
        message: `waha channel get executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in channels/get:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "status" action "statustext".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"data":{
 
"text": "heloo",
"backgroundColor": "#38b42f",
"font": 0,
"linkPreview": true,
"linkPreviewHighQuality": false
}
}}
*/
  @Post('status/statustext')
  async statustext(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/status/text`;
      const result = await this.performWahaAction(
        url,
        'statustext',
        'POST',
        data
      );
      return res.json({
        message: `waha status statustext executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in status/statustext:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "getmany".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"data":{
// "sortOrder":"asc"
// "limit":1,
// "offset":0
}
}}
*/
  @Post('chats/getmany')
  async getmanychats(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha chats getmany executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/getmany:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }


  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "getchatoverview".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"data":{
// "ids":["919489479712@c.us"]
// "limit":1,
// "offset":0
}
}}
*/
  @Post('chats/getchatoverview')
  async getchatsoverview(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats/overview`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha chats getchatoverview executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/getchatoverview:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "getchatlimitoverview".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"data":{
"pagination": {
"limit": 20,
"offset": 0
},
"filter": {
"ids": [
"919489479712@c.us"
]
}
}
}}
*/
  @Post('chats/getchatlimitoverview')
  async getchatslimitoverview(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats/overview`;
      const result = await this.performWahaAction(
        url,
        'getchatslimitoverview',
        'POST',
        data
      );
      return res.json({
        message: `waha chats getchatlimitoverview executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/getchatlimitoverview:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "delete".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"data":{
// "ids":["919489479712@c.us"]
// "limit":1,
// "offset":0
}
}}
*/

  @Post('chats/delete')
  async deletechat(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats`;
      const result = await this.performWahaAction(
        url,
        'deletechat',
        'DELETE',
        data
      );
      return res.json({
        message: `waha chats delete executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/delete:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "getchatpicture".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"chatId":"918925845926@c.us",
"data":{
// "refresh":true
}
}}
*/
  @Post('chats/getchatpicture')
  async getchatpicture(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats/${data.data.chatId}/picture`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha chats getchatpicture executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/getchatpicture:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "getmanychatmessage".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"chatId":"916374718606@c.us",
"data":{
// "limit":4
}
}}
*/

  @Post('chats/getmanychatmessage')
  async getmanychatmessage(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats/${data.data.chatId}/messages`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha chats getmanychatmessage executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/getmanychatmessage:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "getchatmessage".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"chatId":"919489479712@c.us",
"Id":"false_919489479712@c.us_6F8DE4B3EEC60B1488F936AE537DEC08"
}}
*/
  @Post('chats/getchatmessage')
  async getchatmessage(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats/${data.data.chatId}/messages`;
      const result = await this.performWahaAction(
        url,
        'gethatmessage',
        'GET',
        data
      );
      return res.json({
        message: `waha chats gethatmessage executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/gethatmessage:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "deletemessage".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"chatId":"919489479712@c.us",
"Id":"false_919489479712@c.us_6F8DE4B3EEC60B1488F936AE537DEC08"
}}
*/

  @Post('chats/deletemessage')
  async deletemessage(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats/${data.data.chatId}/messages`;
      const result = await this.performWahaAction(
        url,
        'deletechatmessage',
        'DELETE',
        data
      );
      return res.json({
        message: `waha chats deletechatmessage executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/deletemessage:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "editmessage".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"chatId":"916374718606@c.us",
"Id":"true_916374718606@c.us_65D6DD02B6E77D5F740950F5FDADAB76",
"data":{
"text": "neeye sollu",
"linkPreview": true,
"linkPreviewHighQuality": true
}
 
}}
*/
  @Post('chats/editmessage')
  async editmessage(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats/${data.data.chatId}/messages`;
      const result = await this.performWahaAction(
        url,
        'editmessage',
        'PUT',
        data
      );
      return res.json({
        message: `waha chats editmessage executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/editmessage:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "pinmessage".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"chatId":"916374718606@c.us",
"messageId":"true_916374718606@c.us_65D6DD02B6E77D5F740950F5FDADAB76",
"data":{
"duration": 86400
}
 
}}
*/

  @Post('chats/pinmessage')
  async pinmessage(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats/${data.data.chatId}/messages/${data.data.messageId}/pin`;
      const result = await this.performWahaAction(
        url,
        'pinmessage',
        'POST',
        data
      );
      return res.json({
        message: `waha chats pinmessage executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/pinmessage:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "unpinmessage".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"chatId":"916374718606@c.us",
"messageId":"true_916374718606@c.us_65D6DD02B6E77D5F740950F5FDADAB76",
"data":{
 
}
 
}}
*/

  @Post('chats/unpinmessage')
  async unpinmessage(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats/${data.data.chatId}/messages/${data.data.messageId}/unpin`;
      const result = await this.performWahaAction(
        url,
        'pinmessage',
        'POST',
        data
      );
      return res.json({
        message: `waha chats pinmessage executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/pinmessage:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "chatarchive".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"chatId":"916374718606@c.us",
"data":{
 
}
 
}}
*/
  @Post('chats/chatarchive')
  async chatarchive(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats/${data.data.chatId}/archive`;
      const result = await this.performWahaAction(
        url,
        'chatarchive',
        'POST',
        data
      );
      return res.json({
        message: `waha chats chatarchive executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/chatarchive:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "chatunarchive".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"chatId":"916374718606@c.us",
"data":{
 
}
 
}}
*/

  @Post('chats/chatunarchive')
  async chatunarchive(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats/${data.data.chatId}/unarchive`;
      const result = await this.performWahaAction(
        url,
        'chatunarchive',
        'POST',
        data
      );
      return res.json({
        message: `waha chats chatunarchive executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/chatunarchive:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "chatunread".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"chatId":"916374718606@c.us",
"data":{
 
}
 
}}
*/

  @Post('chats/chatunread')
  async chatunread(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats/${data.data.chatId}/unarchive`;
      const result = await this.performWahaAction(
        url,
        'chatunread',
        'POST',
        data
      );
      return res.json({
        message: `waha chats chatunread executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/chatunread:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }


  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "clearallmessage".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
    "credentialId":"{{credentialId}}",
    "data":{
         "session": "default",
       "chatId":"918925845926@c.us"
       
    }}
*/
  @Post('chats/clearallmessage')
  async clearallmesssage(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats/${data.data.chatId}/messages`;
      const result = await this.performWahaAction(
        url,
        'deletechatmessage',
        'DELETE',
        data
      );
      return res.json({
        message: `waha chats deletechatmessage executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/deletechatmessage:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }


  /**
* [AUTO-GENERATED] Endpoint for module "chats" action "readunreadmessage".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
  "credentialId":"{{credentialId}}",
  "data":{
       "session": "default",
     "chatId":"918925845926@c.us"
     
  }}
*/
  @Post('chats/readunreadmessage')
  async readunreadmessage(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/chats/${data.data.chatId}/messages/read`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'POST',
        data
      );
      return res.json({
        message: `waha chats deletechatmessage executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in chats/deletechatmessage:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }


  /**
* [AUTO-GENERATED] Endpoint for module "contacts" action "getmany".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
  "credentialId":"{{credentialId}}",
  "data":{
       
     "data":{
      "session": "default"
      // "sortOrder":"asc"
      // "limit":1,
      // "offset":0
     }
  }}
*/

  @Post('contacts/getmany')
  async getmanycontacts(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/contacts/all`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha contacts getmany executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in contacts/getmany:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "contacts" action "get".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
     
   "data":{
    "session": "default",
   "contactId":"917448749858@c.us"
   }
}}
*/

  @Post('contacts/get')
  async getcontacts(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/contacts`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha contacts get executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in contacts/get:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "contacts" action "getcontactscheckexit".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
   
 "data":{
  "session": "default",
 "contactId":"917448749858@c.us"
 }
}}
*/
  @Post('contacts/getcontactscheckexit')
  async getcontactscheckexit(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/contacts/check-exists`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha contacts getcontactscheckexit executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in contacts/getcontactscheckexit:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "contacts" action "getcontactabout".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
   
 "data":{
  "session": "default",
 "contactId":"917448749858@c.us"
 }
}}
*/
  @Post('contacts/getcontactabout')
  async getcontactabout(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/contacts/about`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha contacts getcontactabout executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in contacts/getcontactabout:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "contacts" action "getcontactprofilepicture".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
 
"data":{
"session": "default",
"contactId":"917448749858@c.us"
}
}}
*/

  @Post('contacts/getcontactprofilepicture')
  async getcontactprofilepicture(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/contacts/profile-picture`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha contacts getcontactprofilepicture executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in contacts/getcontactprofilepicture:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "contacts" action "block".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
 
"data":{
"session": "default",
"contactId":"917448749858@c.us"
}
}}
*/

  @Post('contacts/block')
  async contactblock(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/contacts/block`;
      const result = await this.performWahaAction(
        url,
        'block',
        'POST',
        data
      );
      return res.json({
        message: `waha contacts block executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in contacts/block:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "contacts" action "unblock".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
 
"data":{
"session": "default",
"contactId":"917448749858@c.us"
}
}}
*/


  @Post('contacts/unblock')
  async contactunblock(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/contacts/unblock`;
      const result = await this.performWahaAction(
        url,
        'unblock',
        'POST',
        data
      );
      return res.json({
        message: `waha contacts unblock executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in contacts/unblock:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "contacts" action "getmanycontactlids".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
 "session": "default",
"data":{"limit":4}
}}
*/

  @Post('contacts/getmanycontactlids')
  async getmanycontactlids(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/lids`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha contacts getallcontactlids executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in contacts/getallcontactlids:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }


  /**
* [AUTO-GENERATED] Endpoint for module "contacts" action "getcontactlids".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"Id":"100141725933697@lid"
}}
*/

  @Post('contacts/getcontactlids')
  async getcontactlids(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/lids`;
      const result = await this.performWahaAction(
        url,
        'get',
        'GET',
        data
      );
      return res.json({
        message: `waha contacts getcontactlids executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in contacts/getcontactlids:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "contacts" action "getlidbyphno  ".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"Id":"919611292842@c.us"
}}
*/

  @Post('contacts/getlidbyphno')
  async getlidbyphno(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/lids/pn`;
      const result = await this.performWahaAction(
        url,
        'get',
        'GET',
        data
      );
      return res.json({
        message: `waha contacts getlidbyphno executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in contacts/getlidbyphno:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "contacts" action "getcontactnumbercount  ".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default"
}}
*/

  @Post('contacts/getcontactnumbercount')
  async getcontactnumbercount(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/lids/count`;
      const result = await this.performWahaAction(
        url,
        'getcontactnumbercount',
        'GET',
        data
      );
      return res.json({
        message: `waha contacts getcontactnumbercount executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in contacts/getcontactnumbercount:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }



  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "create".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"data":{
"name": "MOTO VALKUDATHU",
"participants": [
{
"id": "917448749858@c.us"
},
{
"id": "919489479712@c.us"
},
{
"id": "919025815302@c.us"
}
]
}
}}
*/

  @Post('groups/create')
  async creategroup(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups`;
      const result = await this.performWahaAction(
        url,
        'create',
        'POST',
        data
      );
      return res.json({
        message: `waha groups create executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/create:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "getmany".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"data":{
 
}
}}
*/

  @Post('groups/getmany')
  async getmanygroups(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha groups getmany executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/getmany:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "get".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"Id":"120363420528045816@g.us"
}}
*/

  @Post('groups/get')
  async getgroups(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups`;
      const result = await this.performWahaAction(
        url,
        'get',
        'GET',
        data
      );
      return res.json({
        message: `waha groups get executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/get:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "delete".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"Id":"120363420528045816@g.us"
}}
*/
  @Post('groups/delete')
  async deletegroups(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups`;
      const result = await this.performWahaAction(
        url,
        'delete',
        'DELETE',
        data
      );
      return res.json({
        message: `waha groups delete executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/delete:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "leave".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"Id":"120363420528045816@g.us"
}}
*/

  @Post('groups/leave')
  async leavegroups(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/${data.data.groupId}/leave`;
      const result = await this.performWahaAction(
        url,
        'leave',
        'POST',
        data
      );
      return res.json({
        message: `waha groups leave executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/leave:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "getgrouppicture".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"groupId":"120363025509577146@g.us"
}}
*/

  @Post('groups/getgrouppicture')
  async getgrouppicture(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/${data.data.groupId}/picture`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha groups getgrouppicture executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/getgrouppicture:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "updategroupdescription".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"groupId":"120363420744078695@g.us",
"data":{
"description":"hello moto"
}
}}
*/

  @Post('groups/updategroupdescription')
  async updategroupdescription(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/${data.data.groupId}/description`;
      const result = await this.performWahaAction(
        url,
        'updategroupdescription',
        'PUT',
        data
      );
      return res.json({
        message: `waha groups updategroupdescription executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/updategroupdescription:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }
  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "updategroupsubject".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"groupId":"120363420744078695@g.us",
"data":{
"subject":"hello moto"
}
}}
*/

  @Post('groups/updategroupsubject')
  async updategroupsubject(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/${data.data.groupId}/subject`;
      const result = await this.performWahaAction(
        url,
        'updategroupsubject',
        'PUT',
        data
      );
      return res.json({
        message: `waha groups updategroupsubject executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/updategroupsubject:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "updategroupsetting".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"groupId":"120363420744078695@g.us",
"data":{
"adminsOnly":true
}
}}
*/

  @Post('groups/updategroupsetting')
  async updategroupsetting(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/${data.data.groupId}/settings/security/info-admin-only`;
      const result = await this.performWahaAction(
        url,
        'updategroupsetting',
        'PUT',
        data
      );
      return res.json({
        message: `waha groups updategroupsetting executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/updategroupsetting:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "getgroupsetting".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"groupId":"120363420744078695@g.us"
}}
*/

  @Post('groups/getgroupsetting')
  async getgroupsetting(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/${data.data.groupId}/settings/security/info-admin-only`;
      const result = await this.performWahaAction(
        url,
        'getgroupsetting',
        'GET',
        data
      );
      return res.json({
        message: `waha groups getgroupsetting executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/getgroupsetting:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }


  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "getgroupinvitecode".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"groupId":"120363420744078695@g.us"
}}
*/

  @Post('groups/getgroupinvitecode')
  async getgroupinvitecode(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/${data.data.groupId}/invite-code`;
      const result = await this.performWahaAction(
        url,
        'getgroupinvitecode',
        'GET',
        data
      );
      return res.json({
        message: `waha groups getgroupinvitecode executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/getgroupinvitecode:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "generatenewgroupinvitecode".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"groupId":"120363420744078695@g.us"
}}
*/

  @Post('groups/generatenewgroupinvitecode')
  async generatenewgroupinvitecode(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/${data.data.groupId}/invite-code/revoke`;
      const result = await this.performWahaAction(
        url,
        'generatenewgroupinvitecode',
        'POST',
        data
      );
      return res.json({
        message: `waha groups generatenewgroupinvitecode executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/generatenewgroupinvitecode:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "getgroupparticipants".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"groupId":"120363420744078695@g.us"
}}
*/

  @Post('groups/getgroupparticipants')
  async getgroupparticipants(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/${data.data.groupId}/participants`;
      const result = await this.performWahaAction(
        url,
        'getgroupparticipants',
        'GET',
        data
      );
      return res.json({
        message: `waha groups getgroupparticipants executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/getgroupparticipants:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }


  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "addgroupparticipants".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"groupId":"120363420744078695@g.us",
"data":{
"participants": [
{
"id": "917092115124@c.us"
}
]
}
}}
*/
  @Post('groups/addgroupparticipants')
  async addgroupparticipants(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/${data.data.groupId}/participants/add`;
      const result = await this.performWahaAction(
        url,
        'addgroupparticipants',
        'POST',
        data
      );
      return res.json({
        message: `waha groups addgroupparticipants executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/addgroupparticipants:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }


  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "removegroupparticipants".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"groupId":"120363420744078695@g.us",
"data":{
"participants": [
{
"id": "917092115124@c.us"
}
]
}
}}
*/
  @Post('groups/removegroupparticipants')
  async removegroupparticipants(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/${data.data.groupId}/participants/remove`;
      const result = await this.performWahaAction(
        url,
        'removegroupparticipants',
        'POST',
        data
      );
      return res.json({
        message: `waha groups removegroupparticipants executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/removegroupparticipants:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "promotegroupadminparticipants".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"groupId":"120363420744078695@g.us",
"data":{
"participants": [
{
"id": "917092115124@c.us"
}
]
}
}}
*/
  @Post('groups/promotegroupadminparticipants')
  async promotegroupadminparticipants(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/${data.data.groupId}/admin/promote`;
      const result = await this.performWahaAction(
        url,
        'promotegroupadminparticipants',
        'POST',
        data
      );
      return res.json({
        message: `waha groups promotegroupadminparticipants executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/promotegroupadminparticipants:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "demotegroupadminparticipants".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"groupId":"120363420744078695@g.us",
"data":{
"participants": [
{
"id": "917092115124@c.us"
}
]
}
}}
*/
  @Post('groups/demotegroupadminparticipants')
  async demotegroupadminparticipants(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/${data.data.groupId}/admin/demote`;
      const result = await this.performWahaAction(
        url,
        'demotegroupadminparticipants',
        'POST',
        data
      );
      return res.json({
        message: `waha groups demotegroupadminparticipants executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/demotegroupadminparticipants:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "getjoininfo".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"data":{
"code":"https://chat.whatsapp.com/JDx78qOBGAP003ZfVJbNdv"
}
}}
*/

  @Post('groups/getjoininfo')
  async getgroupjoininfo(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/join-info`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return res.json({
        message: `waha groups getjoininfo executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/getjoininfo:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "join".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
"credentialId":"{{credentialId}}",
"data":{
"session": "default",
"data":{
"code":"https://chat.whatsapp.com/JDx78qOBGAP003ZfVJbNdv"
}
}}
*/
  @Post('groups/join')
  async joingroup(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/join`;
      const result = await this.performWahaAction(
        url,
        'join',
        'POST',
        data
      );
      return res.json({
        message: `waha groups join executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/join:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  /**
* [AUTO-GENERATED] Endpoint for module "groups" action "getgroupcount".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
    "credentialId":"{{credentialId}}",
    "data":{
             "session": "default"
    }}
*/
  @Post('groups/getgroupcount')
  async getgroupcount(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/count`;
      const result = await this.performWahaAction(
        url,
        'getgroupcount',
        'GET',
        data
      );
      return res.json({
        message: `waha groups getgroupcount executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/getgroupcount:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

    /**
* [AUTO-GENERATED] Endpoint for module "groups" action "refreshgroup".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
    "credentialId":"{{credentialId}}",
    "data":{
             "session": "default",
             "data":{
                
             }
    }}
*/

  @Post('groups/refreshgroup')
  async refreshgroup(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/groups/refresh`;
      const result = await this.performWahaAction(
        url,
        'refreshgroup',
        'POST',
        data
      );
      return res.json({
        message: `waha groups refreshgroup executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in groups/refreshgroup:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  // Presence modules



    /**
* [AUTO-GENERATED] Endpoint for module "presence" action "get".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
    "credentialId":"{{credentialId}}",
    "data":{
             "session": "default",
               "Id": "917092115124@c.us"
            
           
    }}
*/

  @Post('presence/get')
  async getpresence(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/presence`;
      const result = await this.performWahaAction(
        url,
        'get',
        'GET',
        data
      );
      return res.json({
        message: `waha presence get executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in presence/get:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

      /**
* [AUTO-GENERATED] Endpoint for module "presence" action "subcrivepresence".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
    "credentialId":"{{credentialId}}",
    "data":{
             "session": "default",
               "chatId": "917092115124@c.us"
            
           
    }}
*/

  @Post('presence/subcrivepresence')
  async subscrivepresence(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/${data.data.session}/presence/${data.data.chatId}/subscribe`;
      const result = await this.performWahaAction(
        url,
        'subcrivepresence',
        'POST',
        data
      );
      return res.json({
        message: `waha presence subcrivepresence executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in presence/subcrivepresence:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  // 🔍 Observability



        /**
* [AUTO-GENERATED] Endpoint for module "observability" action "environment".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
    "credentialId":"{{credentialId}}",
    "data":{
           
            
              
            
           
    }}
*/
  @Post('observability/environment')
  async getenvironment(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/server/environment`;
      const result = await this.performWahaAction(
        url,
        'environment',
        'GET',
        data
      );
      return res.json({
        message: `waha observability environment executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in observability/environment:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }


        /**
* [AUTO-GENERATED] Endpoint for module "observability" action "version".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
    "credentialId":"{{credentialId}}",
    "data":{
           
            
              
            
           
    }}
*/
  @Post('observability/version')
  async getserverversion(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/server/version`;
      const result = await this.performWahaAction(
        url,
        'version',
        'GET',
        data
      );
      return res.json({
        message: `waha observability version executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in observability/version:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

          /**
* [AUTO-GENERATED] Endpoint for module "observability" action "status".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
    "credentialId":"{{credentialId}}",
    "data":{
           
            
              
            
           
    }}
*/
  @Post('observability/status')
  async getserverstatus(@Body() data: any, @Res() res: Response) {
    try {

      const url = `api/server/status`;
      const result = await this.performWahaAction(
        url,
        'status',
        'GET',
        data
      );
      return res.json({
        message: `waha observability status executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in observability/status:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

          /**
* [AUTO-GENERATED] Endpoint for module "observability" action "ping".
*  - Request Parameters (data): 
* - credentialId: string
* - data: object (data to update)
* - Calls the integration helper "performWahaAction".
* DO NOT modify the method signature.
*  Example usage:
{
    "credentialId":"{{credentialId}}",
    "data":{
           
            
              
            
           
    }}
*/
  @Post('observability/ping')
  async getping(@Body() data: any, @Res() res: Response) {
    try {

      const url = `ping`;
      const result = await this.performWahaAction(
        url,
        'ping',
        'GET',
        data
      );
      return res.json({
        message: `waha observability ping executed successfully`,
        result,
      });


    } catch (error) {

      this.logger.error(`Error in observability/ping:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  async getAllSession(@Body() data: any) {
    try {

      const url = `api/sessions`;

      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return result.response.map((data) => ({ name: data.name, status: data.status }))
    } catch (error) {
      this.logger.error(`Error in session/getmany:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  async getAllChannel(@Body() data: any) {
    try {
      const session = "default"
      const url = `api/${session}/channels`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return result.response.map((data) => ({ Id: data.id, name: data.name }))


    } catch (error) {
      this.logger.error(`Error in channels/getmany:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  async getAllchats(@Body() data: any) {
    try {
      const session = 'default'
      const url = `api/${session}/chats`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return result.response.map((data) => ({ Id: data.id, name: data.name }))

    } catch (error) {

      this.logger.error(`Error in chats/getmany:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  async getAllchatmessage(@Body() data: any,) {
    try {
      const session = "default"
      const chatId = "917448749858@c.us"
      const url = `api/${session}/chats/${chatId}/messages`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return result.response.map((data) => ({ Id: data.id, body: data.body }))


    } catch (error) {

      this.logger.error(`Error in chats/getmanychatmessage:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  async getAllcontacts(@Body() data: any) {
    try {

      const url = `api/contacts/all`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return result.response.map((data) => ({ Id: data.id, name: data.name, number: data.number }))


    } catch (error) {

      this.logger.error(`Error in contacts/getmany:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  async getAllcontactlids(@Body() data: any,) {
    try {

      const session = "default"
      const url = `api/${session}/lids`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return result.response.map((data) => ({ Id: data.lid }))


    } catch (error) {

      this.logger.error(`Error in contacts/getallcontactlids:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  async getcontactbyphone(@Body() data: any,) {
    try {

      const session = "default"
      const url = `api/${session}/lids`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return result.response.map((data) => ({ Id: data.pn }))


    } catch (error) {

      this.logger.error(`Error in contacts/getallcontactlids:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

  async getAllgroups(@Body() data: any) {
    try {
      const session = "default"
      const url = `api/${session}/groups`;
      const result = await this.performWahaAction(
        url,
        'getmany',
        'GET',
        data
      );
      return result.response.map((data) => ({ Id: data.groupMetadata.id }))


    } catch (error) {

      this.logger.error(`Error in groups/getmany:`, error);
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

    }
  }

   private async generateFields(
    category: string,
    name: string
  ) {
    if (!fields || !Array.isArray(fields)) {
      throw new Error("Fields array is not defined or is not an array")
    }
    const filteredFields = fields.filter(
      (field) =>
        field.displayOptions &&
        field.displayOptions.show &&
        field.displayOptions.show.category &&
        field.displayOptions.show.category.includes(category) &&
        (field.displayOptions.show.name
          ? field.displayOptions.show.name.includes(name)
          : true
        )
    );
    return filteredFields
  }

  @Post('getfields')
  async getfields(
    @Body() body: {
      category: string;
      name: string;
      credentialsId: any
    }
  ) {
    const { category, name, credentialsId } = body;
    try {
      await this.initializeFields(credentialsId);
      const relevantFields = await this.generateFields(category, name);
      return relevantFields;
    } catch (error) {
      return [];
    }
  }

    async initializeFields(data: any) {
    for (const field of fields) {
      if (typeof field.init === 'function') {
        const datas = { credentialsId: data, data: {} }
        await field.init(datas);
      }
    }
  }

  public async curl(
    module: string,
    action: string,
    method: string,
    argumentData: any
  ) {
    try {
      console.log('data', argumentData

      )
      const { credentialsId } = argumentData;
      const initializeData = await this.initialize(credentialsId);
      const { apiKey, baseUrl } = initializeData.credentials;
      let url = `${baseUrl}/${module}`;
      if (argumentData.data.Id) url += `/${argumentData.data.Id}`;
      const token = Buffer.from(`u7br0hStyQxH2iUXRYU:X`).toString('base64');
      const headers = {
        'X-Api-Key': apiKey, 'Accept': 'application/json', 'Content-Type': 'application/json'
      }
      const options: any = {
        url,
        method,
        headers
      }

      if (action === 'getmany') {
        if (argumentData.data.data) options.params = argumentData.data.data;
      } else {
        if (argumentData.data.data) options.data = argumentData.data.data;
      }
      console.log(options)
      const response = await axios(options);
      return {
        response: response.data,
        status: response.status
      }
    } catch (error) {
      // console.log(error);
      return {
        error: error?.response?.data || error.message,
        status: error.status
      }
    }
  }
  private async performWahaAction(
    module: string,
    action: string,
    method: string,
    data: any
  ): Promise<any> {
    const result = await this.curl(module, action, method, data);
    return result

  }


}
export const wahaController = new WahaController();