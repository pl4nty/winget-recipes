export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aleksoid1978',
		repo: 'MPC-BE',
	},
	urls: [
		'https://github.com/Aleksoid1978/MPC-BE/releases/download/{version}/MPC-BE.{version}.x86-installer.zip',
		'https://github.com/Aleksoid1978/MPC-BE/releases/download/{version}/MPC-BE.{version}.x64-installer.zip',
	],
});
