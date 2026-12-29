import { defineBackend } from '@aws-amplify/backend';
import { data } from './data/resource';

// Register Amplify Gen 2 backend resources
defineBackend({
  data,
});
