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


//Get Zernio Profile 
export const getZernioProfileService = async (username: string) => {

 const { data } = await zernio.profiles.listProfiles();

const profile = data.profiles?.find(
  (profile: any) => profile.name === username
);

if (!profile) {
  throw new Error("Zernio profile not found");
}

return profile;
};



//Delete zernio profile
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