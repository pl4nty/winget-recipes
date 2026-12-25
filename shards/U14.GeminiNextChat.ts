export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'u14app',
		repo: 'neo-chat',
		assetRegex:
			/^(?:gemini-next-chat_[\w.+-]+_x64-setup\.exe|gemini-next-chat_[\w.+-]+_x64_en-US\.msi)$/i,
		method: 'api-sort',
		perPage: 100,
	},
});
