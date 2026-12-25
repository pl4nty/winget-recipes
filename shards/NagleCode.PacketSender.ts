export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dannagle',
		repo: 'PacketSender',
	},
	urls: [
		'https://github.com/dannagle/PacketSender/releases/download/v{version}/PacketSender_x64_v{version}.exe',
	],
});
