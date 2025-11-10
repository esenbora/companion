<template>
    <NuxtImg v-bind="{ ...props, ...$attrs }" />
</template>

<script setup>
/**
 * 🚨 IMPORTANT! 🚨
 * Do not use `v-if` (or wrap this component with a parent/container that uses `v-if`) for static images.
 * Use `v-show` instead to avoid missing images in production.
 * Example:
 * <Image v-show="shouldShow" src="/images/logo.png" alt="Logo" />
 * // BAD: <Image v-if="shouldShow" src="/images/logo.png" alt="Logo" />
 *
 * 🚨 SECURITY NOTE (for external images):
 * If your Nuxt config uses domains: ['*'], your server acts as an open image proxy.
 * For public SaaS, restrict to trusted domains for security.
 * See: https://image.nuxt.com/providers/ipx/
 *
 * --- Example Usage ---
 * <Image
 *   src="/images/sample.jpg"
 *   alt="User avatar"
 * />
 *
 * If possible, always set width and height for best performance and layout stability.
 * But you can leave them out for dynamic images with unknown sizes.
 **/

const props = defineProps({
    // The image URL or path. Can be relative (e.g. '/images/logo.png') or absolute.
    // If empty, will render nothing or use placeholder if provided.
    src: { type: String, default: '' },

    // The alt text for accessibility and SEO. Always provide a descriptive value if possible.
    alt: { type: String, default: '' }, // accessibility best practice

    // The image width in pixels (number or string). For best performance, always set width.
    width: [String, Number], // in px

    // The image height in pixels (number or string). For best performance, always set height.
    height: [String, Number], // in px

    // Responsive sizes attribute. Use HTML sizes syntax to control which image size is loaded at different breakpoints.
    // Example: sizes="(max-width: 640px) 300px, 500px"
    sizes: { type: String },

    // Object-fit CSS property for cropping or containment. Example: fit="cover" or fit="contain"
    fit: { type: String },

    // Output format for the image. Default is 'webp' for smaller files and modern browser support.
    format: { type: String, default: 'webp' },

    // Quality setting (number from 1-100) for image optimization. Higher is better quality, larger file.
    quality: [String, Number],

    // Lazy loading behavior. 'lazy' (default) loads when in view, 'eager' loads immediately.
    loading: { type: String, default: 'lazy' },

    // Optional fallback or placeholder image URL. Shown if src is missing or empty.
    placeholder: { type: String },

    nonce: { type: String, default: '' },

    // ...add more NuxtImg props as needed. For reference: https://image.nuxt.com/usage/nuxt-img
});
</script>
