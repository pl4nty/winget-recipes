export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'asheroto',
		repo: 'MessagesForWeb',
	},
	urls: [
		'https://github.com/asheroto/MessagesForWeb/releases/download/{version}/MessagesForWeb.exe',
	],
});
