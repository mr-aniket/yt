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
};