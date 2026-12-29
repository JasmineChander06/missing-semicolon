import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

// Amplify Gen 2 Data schema with public API key (create & read only, 30-day expiry)
const schema = a.schema({
  Profile: a
    .model({
      name: a.string().required(),
      branch: a.string().required(),
      year: a.string().required(),
      skills: a.string().array().required(),
      contact: a.string().required(),
    })
    .authorization((allow) => [allow.publicApiKey().to(['create', 'read'])]),

  Project: a
    .model({
      title: a.string().required(),
      description: a.string().required(),
      requiredSkills: a.string().array().required(),
      deadline: a.string().required(),
      ownerId: a.string().required(),
      ownerName: a.string(),
    })
    .authorization((allow) => [allow.publicApiKey().to(['create', 'read'])]),

  JoinRequest: a
    .model({
      projectId: a.string().required(),
      profileId: a.string().required(),
      message: a.string().required(),
    })
    .authorization((allow) => [allow.publicApiKey().to(['create', 'read'])]),

  Vote: a
    .model({
      projectId: a.string().required(),
      profileId: a.string().required(),
    })
    .authorization((allow) => [allow.publicApiKey().to(['create', 'read'])]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
    apiKeyAuthorizationMode: {
      expiresInDays: 30,
    },
  },
});
