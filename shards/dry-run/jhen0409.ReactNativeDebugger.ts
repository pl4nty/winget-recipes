export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jhen0409',
		repo: 'react-native-debugger',
	},
	urls: [
		{
			url: 'https://github.com/jhen0409/react-native-debugger/releases/download/v{version}/react_native_debugger-{version}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
