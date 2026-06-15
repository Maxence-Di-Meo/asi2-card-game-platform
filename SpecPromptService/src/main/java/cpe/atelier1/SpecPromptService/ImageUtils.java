package cpe.atelier1.SpecPromptService;

import java.io.*;
import java.net.URL;
import java.util.Base64;
import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;

public class ImageUtils {

    public static String convertImageToBase64(String imageUrl) throws IOException {
        // Create a URL object from the image URL
        URL url = new URL(imageUrl);

        // Read the image from the URL into a BufferedImage
        BufferedImage image = ImageIO.read(url);

        // Create a ByteArrayOutputStream to hold the bytes of the image
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();

        // Write the image to the ByteArrayOutputStream in a specific format (e.g., "jpg")
        ImageIO.write(image, "jpg", byteArrayOutputStream);

        // Convert the byte array to Base64
        return Base64.getEncoder().encodeToString(byteArrayOutputStream.toByteArray());
    }
}
