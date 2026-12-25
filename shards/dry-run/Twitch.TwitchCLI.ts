export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'twitchdev',
		repo: 'twitch-cli',
	},
	urls: [
		'https://github.com/twitchdev/twitch-cli/releases/download/v{version}/twitch-cli_{version}_Windows_i386.zip',
		'https://github.com/twitchdev/twitch-cli/releases/download/v{version}/twitch-cli_{version}_Windows_x86_64.zip',
	],
});
