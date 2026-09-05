const uploadImage = async(image) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
            // Image is converted to base64
            const result = reader.result;

            resolve({
                url: result, // This is the base64 data URL
                secure_url: result,
                id: `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
            });
        };

        reader.onerror = (error) => {
            reject(new Error('Failed to read image file'));
        };

        reader.readAsDataURL(image);
    });
}

export default uploadImage;

