import { useEffect, useState, useRef } from "react";
import { Text } from "react-native";

import { CameraView, useCameraPermissions, useMicrophonePermissions } from "expo-camera";
import { shareAsync } from "expo-sharing";
import * as MediaLibrary from "expo-media-library";

import VideoPlayer from "./src/components/VideoPlayer";
import CameraViewComp from "./src/components/CameraView";

type RecordedVideo = { uri: string };

export default function App() {
  const cameraRef = useRef<CameraView>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [video, setVideo] = useState<RecordedVideo | undefined>();

  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [microphonePermission, requestMicrophonePermission] = useMicrophonePermissions();
  const [hasMediaLibraryPermission, setHasMediaLibraryPermission] = useState(false);

  useEffect(() => {
    (async () => {
      await requestCameraPermission();
      await requestMicrophonePermission();
      const mediaLibraryPermission = await MediaLibrary.requestPermissionsAsync();
      setHasMediaLibraryPermission(mediaLibraryPermission.status === "granted");
    })();
  }, []);

  const recordVideo = () => {
    setIsRecording(true);
    if (cameraRef?.current) {
      cameraRef.current
        .recordAsync({ maxDuration: 60 })
        .then((recordedVideo) => {
          if (recordedVideo) setVideo(recordedVideo);
        })
        .catch(() => {})
        .finally(() => setIsRecording(false));
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
    cameraRef.current?.stopRecording();
  };

  const saveVideo = () => {
    if (!video) return;
    MediaLibrary.saveToLibraryAsync(video.uri).then(() => setVideo(undefined));
  };

  const shareVideo = () => {
    if (!video) return;
    shareAsync(video.uri).then(() => setVideo(undefined));
  };

  const discardVideo = () => setVideo(undefined);

  if (!cameraPermission || !microphonePermission) {
    return <Text>Carregando permissões...</Text>;
  }

  if (!cameraPermission.granted || !microphonePermission.granted) {
    return <Text>Não tem permissão de camera ou audio</Text>;
  }

  if (!hasMediaLibraryPermission) {
    return <Text>Não tem acesso a bibliotecas</Text>;
  }

  if (video) {
    return (
      <VideoPlayer
        video={video}
        onShare={shareVideo}
        onSave={saveVideo}
        onDiscard={discardVideo}
      />
    );
  }

  return (
    <CameraViewComp
      cameraRef={cameraRef}
      isRecording={isRecording}
      onRecord={recordVideo}
      onStopRecording={stopRecording}
    />
  );
}
