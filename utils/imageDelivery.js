module.exports = function imageDelivery(value, width) {
    if (typeof value !== "string" || !value.startsWith("https://res.cloudinary.com/")) return value;
    const uploadPath = "/image/upload/";
    if (!value.includes(uploadPath) || value.includes("/s--")) return value;
    return value.replace(uploadPath, `${uploadPath}c_limit,w_${width}/q_auto/f_auto/`);
};
