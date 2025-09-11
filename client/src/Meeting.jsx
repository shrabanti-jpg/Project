import React, { useEffect } from 'react'
import { useDyteClient, DyteProvider, useDyteMeeting } from '@dytesdk/react-web-core'
import { DyteMeeting } from '@dytesdk/react-ui-kit'


export default function Meeting({ meetingInfo }) {
  const [meeting, initMeeting] = useDyteClient();
  const authToken = meetingInfo?.participant?.token;
  console.log('authToken:', authToken);
  useEffect(() => {
    const joinMeeting = async () => {
      if (!authToken) return;

      try {
        console.log('Calling initMeeting with:', authToken);
        initMeeting({
          authToken: authToken, defaults: {
            audio: true,
            video: true,
          },
          onError: (error) => console.error("Dyte Meeting Error:", error)
        });
      } catch (err) {
        console.error("Error initializing meeting", err);
      }
    };

    joinMeeting();
  }, [authToken]);

  console.log('meeting (after useEffect):', meeting);

  return (
    <DyteProvider value={meeting}>
      <MyMeetingUI />
    </DyteProvider>
  );
}

function MyMeetingUI() {
  const { meeting } = useDyteMeeting();
  return (
    <DyteMeeting mode="fill" meeting={meeting} showSetupScreen={false} style={{ height: '480px' }}/>
  );

} 