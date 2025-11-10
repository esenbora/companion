<template>
    <div class="container mx-auto max-w-3xl px-4 py-8">
        <h1 class="mb-8 text-3xl font-bold">{{ t('pages.tos.title', { appName: appConfig.appName }) }}</h1>
        <div class="max-w-none">
            <p class="mb-4">{{ t('pages.tos.lastUpdated', { date: d(new Date(), 'short') }) }}</p>
            <template v-for="(section, key) in tm('pages.tos.sections')" :key="key">
                <h2 class="mt-6 mb-4 text-2xl font-semibold">{{ section?.title }}</h2>
                <div class="prose mb-4 max-w-none" v-html="section?.content" />
            </template>
        </div>
    </div>
</template>

<script setup>
import { appConfig } from '#shared/config';

const { d, t, tm } = useNuxtApp().$language;
/*
    1) Fill in the following information to generate the TERMS OF SERVICE.
    2) Once you have the information, run the prompt in GPT to generate the Terms of Service.
    3) Copy the generated JSON output (an array) into the locale file `pages.tos.sections`.
    4) For other languages, use the same prompt but mention specific language in the prompt. And the output to put in locales file.

    ----------------------------------------------------
    TERMS OF SERVICE PROMPT IN GPT
    ----------------------------------------------------
    1. First, refer to the following information (wait for their input if empty):
    - App name: ''
    - Website domain (e.g., myapp.com): ''
    - Contact email address: ''
    - Short description of what the service does: ''

    2. Generate a professional, business-appropriate Terms of Service for a SaaS product using the information above. 
    Structure the output as a JSON object with this format:
    {
        "sections": [
        { "title": "<Section Title>", "content": "<Detailed section content, inserting the info above where relevant>" },
        ...
        ]
    }

    Include the following sections:
        - Introduction
        - User Responsibilities & Eligibility
        - Account Creation & Security
        - Payments & Subscriptions (if the service is paid)
        - Acceptable Use Policy
        - Intellectual Property
        - Limitation of Liability & Disclaimer
        - Termination
        - Governing Law
        - Contact Information

    Use the provided app name, domain, service description, and contact email address throughout the document for accuracy. Return only the JSON.
*/
</script>
