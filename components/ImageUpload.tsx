"use client";
import React from "react";
import { IKImage, ImageKitProvider, IKUpload } from "imagekitio-next";
import config from "@/lib/config";

const authenticator = async () => {
  try {
    const response = await fetch(`${config.env.apiEndpoint}/api/auth/imagekit`);

    if (!response) {
      const errorTxt = await response.text();

      throw new Error(
        `Authentication request failed with status ${response.status}`
      );
    }

    const data = await response.json();

    const { signature, expire, token } = data;
    return {
      signature,
      expire,
      token,
    };
  } catch (error: any) {
    throw new Error(`Authentication request failed:  ${error.message}`, error);
  }
};

const ImageUpload = () => {
  return <div>ImageUpload</div>;
};

export default ImageUpload;
