export default defineShard({
	strategy: async () => {
		const {
			desktop: { version },
		} = await Anthelion.ky('https://desk.likefont.com/client/update', {
			headers: { 'user-agent': 'likefont/0' },
		}).json<{ desktop: { version: string } }>();

		return { version };
	},
	urls: [
		'https://en.likefont.com/download/windows/LikeFont.exe',
		'https://www.likefont.com/download/windows/LikeFont.exe',
	],
});
