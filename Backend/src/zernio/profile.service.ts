import Zernio from '@zernio/node';

const zernio = new Zernio({ apiKey: process.env.ZERNIO_API_KEY });


//Create Zernio Service
export const createZernioProfileService = async (username: string) => {
  const { data } = await zernio.profiles.createProfile({
  body: {
    name: username,
  },
});
if (!data.profile) throw new Error("Failed to create Zernio profile");
return data;
};


export const deleteZernioProfileService = async (profileId: string) => {
    const { data } = await zernio.profiles.deleteProfile({
    path: {
        profileId,
    },
    });
    if(!data.deleted){
        throw new Error("Failed to delete Zernio profile");
    }
    return data;
};