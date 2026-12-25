export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SamsidParty',
		repo: 'OberonRemote',
	},
	urls: [
		'https://github.com/SamsidParty/OberonRemote/releases/download/{version}/Oberon.Msixbundle',
	],
});
