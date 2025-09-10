import React, { useEffect } from 'react'
import { useDyteClient, DyteProvider, useDyteMeeting } from '@dytesdk/react-web-core'
import { DyteMeeting } from '@dytesdk/react-ui-kit'


export default function Meeting({ meetingInfo }) {
  const [meeting, initMeeting] = useDyteClient();
  console.log('.........', meetingInfo)
  const authToken = meetingInfo?.participant?.token;
  console.log('authToken:', authToken);
  console.log('initMeeting:', initMeeting);
  console.log('meeting (before useEffect):', meeting);
  useEffect(() => {
    const joinMeeting = async () => {
      if (!authToken) return;

      try {
        console.log('Calling initMeeting with:', authToken);
        initMeeting({
          authToken: authToken, defaults: {
            audio: false,
            video: false,
          },
          onError: (error) => console.error("Dyte Meeting Error:", error)
        });
        console.log("dyteMeeting from initMeeting:");
        console.log("Dyte meeting initialized");
      } catch (err) {
        console.error("Error initializing meeting", err);
      }
    };

    joinMeeting();
  }, [authToken, initMeeting]);

  // if (!meeting) return <div>Loading meeting…</div>;
  console.log('meeting (after useEffect):', meeting);

  // if (!meeting) return <div>Loading meeting…</div>;

  return (
    <DyteProvider value={meeting}>
      {/* <div style={{ height: "100vh", width: "100vw" }}>
        <DyteMeeting meeting={meeting} mode="fill" />
      </div> */}
      <MyMeetingUI />
    </DyteProvider>
  );
}

function MyMeetingUI() {
  const { meeting } = useDyteMeeting();
  return (
    <DyteMeeting mode="fill" meeting={meeting} showSetupScreen={false}  style={{ height: '480px' }} />
  );

} 