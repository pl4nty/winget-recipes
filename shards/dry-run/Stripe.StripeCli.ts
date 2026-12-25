export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stripe',
		repo: 'stripe-cli',
	},
	urls: [
		'https://github.com/stripe/stripe-cli/releases/download/v{version}/stripe_{version}_windows_i386.zip',
		'https://github.com/stripe/stripe-cli/releases/download/v{version}/stripe_{version}_windows_x86_64.zip',
	],
});
