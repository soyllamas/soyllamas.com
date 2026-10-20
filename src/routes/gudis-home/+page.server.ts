import {redirect} from '@sveltejs/kit';

export const load = () => {
    throw redirect(303, 'https://mi-cuarto-en-cdmx.mintyshell13.chatgpt.site/');
};
