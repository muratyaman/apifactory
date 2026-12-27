import openapi from './src/generated/pet-store.json' with { type: 'json' };

// const apifactory = require('apifactory'); // when published to npm
import apiFactory from '../src/index.mjs';

const refJsonFilePath = '../../generated/pet-store.json';
const refTsFilePath = '../../generated/pet-store.js';
const destinationFolder = './src/http/operations';

apiFactory(openapi, refJsonFilePath, refTsFilePath, destinationFolder);
