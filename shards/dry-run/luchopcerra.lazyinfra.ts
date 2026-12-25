export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'luchopcerra',
		repo: 'lazyinfra',
	},
	urls: [
		'https://github.com/luchopcerra/lazyinfra/releases/download/v{version}/lazyinfra_{version}_windows_amd64.zip',
		'https://github.com/luchopcerra/lazyinfra/releases/download/v{version}/lazyinfra_{version}_windows_arm64.zip',
	],
});
