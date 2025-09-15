import { Video } from '../types/video';

const API_URL = 'http://192.168.29.20:4000/';

const timeoutPromise = (ms: number, message: string): Promise<never> => {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error(message));
    }, ms);
  });
};

export const fetchVideos = async (): Promise<Video[]> => {
    try{
        const response = await Promise.race([
            fetch( API_URL, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            }),
            timeoutPromise( 10000, 'Request timed out after 10s' ),
        ]);

        if ( !response.ok ) {
            throw new Error( `HTTP error! Status: ${ response.status }` );
        }

        const data: Video[] = await response.json();
        return data;
    } catch ( error ) {
        console.error( 'Error fetching videos from the API:', error );
        throw error;
    }
//   return [
//     {
//       id: "JRsBN8oSr84",
//       title: "Oggy and the Cockroaches - THE FUGITIVE (S03E18) CARTOON | New Episodes in HD",
//       channel: "OGGY",
//       channelId: "UCNEKMkg_DG8eAyR1BNWsSvw",
//       thumbnail: "https://i.ytimg.com/vi/JRsBN8oSr84/mqdefault.jpg",
//       duration: "19m 58s"
//     },
//     {
//       id: "PE6pb7-tXYA",
//       title: "हिंदी Zig & Sharko - Goin home (S01E49) - Hindi Cartoons for Kid",
//       channel: "Zig & Sharko Hindi - हिन्दी",
//       channelId: "UCbjKw7Y2lgmUFRWsjXT9qLg",
//       thumbnail: "https://i.ytimg.com/vi/PE6pb7-tXYA/mqdefault.jpg",
//       duration: "6m 55s"
//     },
//   ];
};