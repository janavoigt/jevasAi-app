import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "react-native";
import Features from "../components/Features";
import Voice from "@react-native-community/voice";
import { apiCall } from "../api/openAi";
import Tts from "react-native-tts";

export default function HomeScreen() {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>(
    []
  );
  const [recording, setRecording] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [result, setResult] = useState("");

  const scrollViewRef = React.useRef<ScrollView>(null);

  const speechStartHandler = (e: any) => {
    console.log("speech started");
  };

  const speechEndHandler = (e: any) => {
    setRecording(false);
    console.log("speech ended");
  };

  const speechResultsHandler = (e: any) => {
    console.log("speech result handler", e);
    const text = e.value[0];
    setResult(text);
  };

  const spreechErrorHandler = (e: any) => {
    console.log("speech error handler", e);
  };

  const startRecording = async () => {
    setRecording(true);
    setSpeaking(true);
    Tts.stop();
    try {
      await Voice.start("en-US");
    } catch (error) {
      console.log("error", error);
    }
  };

  const stopRecording = async () => {
    try {
      await Voice.stop();
      setRecording(false);
      fetchResponse();
    } catch (error) {
      console.log("error", error);
    }
  };

  const stopSpeaking = () => {
    Tts.stop();
    setSpeaking(false);
    setRecording(false);
  };

  const clearMessages = () => {
    Tts.stop();
    setMessages([]);
  };

  function fetchResponse() {
    if (result.trim().length > 0) {
      let updatedMessages = [...messages];
      updatedMessages.push({ role: "user", content: result.trim() });
      setMessages([...updatedMessages]);
      updateScrollView();

      apiCall(result.trim(), updatedMessages).then((res: any) => {
        if (res.success) {
          setMessages([...res.data]);
          updateScrollView();
          setResult("");
          startTextToSpeech(res.data[res.data.length - 1]);
        } else {
          Alert.alert("API CALL ERROR:", res.msg);
        }
      });
    }

    const startTextToSpeech = (message: any) => {
      if (!message.content.includes("https")) {
        setSpeaking(true);
        Tts.speak("Hello, world!", {
          iosVoiceId: "com.apple.ttsbundle.Moira-compact",
          rate: 0.5,
          androidParams: {
            KEY_PARAM_STREAM: "STREAM_MUSIC",
            KEY_PARAM_VOLUME: 0,
            KEY_PARAM_PAN: 0,
          },
        });
      }
    };

    function updateScrollView() {
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 200);
    }

    useEffect(() => {
      Voice.onSpeechStart = speechStartHandler;
      Voice.onSpeechEnd = speechEndHandler;
      Voice.onSpeechResults = speechResultsHandler;
      Voice.onSpeechError = spreechErrorHandler;

      Tts.addEventListener("tts-start", (event) => console.log("start", event));
      Tts.addEventListener("tts-progress", (event) =>
        console.log("progress", event)
      );
      Tts.addEventListener("tts-finish", (event) => {
        console.log("finish", event);
        setSpeaking(false);
      });
      Tts.addEventListener("tts-cancel", (event) =>
        console.log("cancel", event)
      );

      return () => {
        Voice.destroy().then(Voice.removeAllListeners);
      };
    }, []);

    return (
      <View style={{ flex: 1, backgroundColor: "#fff" }}>
        <SafeAreaView style={{ flex: 1, marginHorizontal: 20 }}>
          <View style={{ alignItems: "center", marginTop: hp("1%") }}>
            <Image
              source={require("../../assets/images/boteva.png")}
              style={{ height: hp("20%"), width: wp("30%") }}
            />
          </View>

          {messages.length > 0 ? (
            <View
              style={{
                flex: 1,
                rowGap: 8,
              }}
            >
              <Text
                style={{
                  color: "#374151",
                  fontWeight: "600",
                  marginLeft: 4,
                  fontSize: wp("5"),
                }}
              >
                Assistant
              </Text>

              <View
                style={{
                  height: hp("48%"),
                  backgroundColor: "#E5E5E5",
                  borderRadius: 24,
                  padding: 16,
                }}
              >
                <ScrollView
                  ref={scrollViewRef}
                  bounces={false}
                  style={{ rowGap: 16 }}
                  showsVerticalScrollIndicator={false}
                >
                  {messages.map((message, index) => {
                    if (message.role === "assistant") {
                      if (message.content.includes("https")) {
                        return (
                          <View
                            key={index}
                            style={{
                              flexDirection: "row",
                              justifyContent: "flex-start",
                            }}
                          >
                            <View
                              style={{
                                backgroundColor: "#a7f3d0",
                                borderRadius: 12,
                                padding: 8,
                                width: wp("65%"),
                                borderTopLeftRadius: 0,
                                marginBlock: 4,
                              }}
                            >
                              <Image
                                source={{ uri: message.content }}
                                resizeMode="contain"
                                style={{
                                  height: hp("20%"),
                                  width: wp("60%"),
                                  borderRadius: 16,
                                }}
                              />
                            </View>
                          </View>
                        );
                      } else {
                        return (
                          <View
                            key={index}
                            style={{
                              backgroundColor: "#a7f3d0",
                              borderRadius: 12,
                              padding: 8,
                              width: wp("70%"),
                              borderTopLeftRadius: 0,
                              marginBlock: 4,
                            }}
                          >
                            <Text>{message.content}</Text>
                          </View>
                        );
                      }
                    } else {
                      return (
                        <View
                          key={index}
                          style={{
                            flexDirection: "row",
                            justifyContent: "flex-end",
                          }}
                        >
                          <View
                            style={{
                              backgroundColor: "#FFFFFF",
                              borderRadius: 12,
                              padding: 8,
                              width: wp("70%"),
                              borderTopRightRadius: 0,
                              marginVertical: 4,
                            }}
                          >
                            <Text>{message.content}</Text>
                          </View>
                        </View>
                      );
                    }
                  })}
                </ScrollView>
              </View>
            </View>
          ) : (
            <Features />
          )}
          {/*recording, clear and stop buttons*/}
          <View
            style={{
              position: "absolute",
              bottom: 24,
              left: 0,
              right: 0,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {recording ? (
              <TouchableOpacity onPress={stopRecording}>
                <Image
                  source={require("../../assets/images/voicerecording.gif")}
                  style={{
                    width: hp("14%"),
                    height: hp("14%"),
                  }}
                />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={startRecording}>
                <Image
                  source={require("../../assets/images/recordingicon.png")}
                  style={{
                    width: hp("5%"),
                    height: hp("5%"),
                    margin: 30,
                  }}
                />
              </TouchableOpacity>
            )}

            {messages.length > 0 && (
              <TouchableOpacity
                onPress={clearMessages}
                style={{
                  backgroundColor: "#a7f3d0",
                  padding: 12,
                  borderRadius: 8,
                  position: "absolute",
                  right: 0,
                }}
              >
                <Text style={{ color: "#fff", fontWeight: "500" }}>Clear</Text>
              </TouchableOpacity>
            )}
            {speaking && (
              <TouchableOpacity
                onPress={stopSpeaking}
                style={{
                  backgroundColor: "#fca5a5",
                  padding: 12,
                  borderRadius: 8,
                  position: "absolute",
                  left: 0,
                }}
              >
                <Text style={{ color: "#fff", fontWeight: "500" }}>Stop</Text>
              </TouchableOpacity>
            )}
          </View>
        </SafeAreaView>
      </View>
    );
  }
}
