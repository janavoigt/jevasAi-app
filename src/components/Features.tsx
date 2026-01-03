import { View, Text, Image } from "react-native";
import React from "react";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export default function Features() {
  return (
    <View style={{ height: hp("20%"), rowGap: 16 }}>
      <Text
        style={{
          fontSize: wp("6.5"),
          fontWeight: "600",
          color: "#374151", // text-gray-700
        }}
      >
        Features
      </Text>
      <View
        style={{
          backgroundColor: "#a7f3d0",
          padding: 16,
          borderRadius: 12,
          rowGap: 8,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginLeft: -14,
          }}
        >
          <Image
            source={require("../../assets/images/chatgpticon.png")}
            style={{ height: hp("4%"), width: wp("14%") }}
          />
          <Text
            style={{
              fontSize: wp("4.8"),
              color: "#374151",
              fontWeight: "600",
              marginLeft: -8,
            }}
          >
            ChatGPT
          </Text>
        </View>
        <Text
          style={{
            fontSize: wp("3.5%"),
            color: "#374151",
            fontWeight: "500",
            marginTop: -4,
          }}
        >
          ChatGPT is an artificial intelligence tool that helps generate text,
          answer questions, and support learning. It provides fast, clear
          explanations and practical assistance across many areas.
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "#a5f3fc",
          padding: 16,
          borderRadius: 12,
          rowGap: 8,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Image
            source={require("../../assets/images/dalleicon3.webp")}
            style={{ height: hp("4%"), width: wp("8%") }}
          />
          <Text
            style={{
              fontSize: wp("4.8"),
              color: "#374151",
              fontWeight: "600",
              marginLeft: 6,
            }}
          >
            DALL-E
          </Text>
        </View>
        <Text
          style={{
            fontSize: wp("3.5%"),
            color: "#374151",
            fontWeight: "500",
            marginTop: -4,
          }}
        >
          DALL-E can generate images from text descriptions, allowing users to
          create unique visuals by simply describing what they want to see. It
          offers a fun and creative way to bring ideas to life.
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "#fca5a5",
          padding: 16,
          borderRadius: 12,
          rowGap: 8,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginLeft: -4,
          }}
        >
          <Image
            source={require("../../assets/images/iaicon.png")}
            style={{ height: hp("5%"), width: wp("10%") }}
          />
          <Text
            style={{
              fontSize: wp("4.8"),
              color: "#374151",
              fontWeight: "600",
            }}
          >
            Smart AI
          </Text>
        </View>
        <Text
          style={{
            fontSize: wp("3.5%"),
            color: "#374151",
            fontWeight: "500",
            marginTop: -7,
          }}
        >
          A powerful AI tool that combines the capabilities of ChatGPT and
          DALL-E, provinding you with a seamless experience for generating text
          and images all in one place.
        </Text>
      </View>
    </View>
  );
}
