export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://update.code.visualstudio.com/api/update/win32-x64/insider/latest',
		path: 'productVersion',
	},
	versionRemove: '-insider',
	urls: [
		'https://vscode.download.prss.microsoft.com/dbazure/download/insider/{data.version}/VSCodeSetup-arm64-{data.productVersion}.exe',
		'https://vscode.download.prss.microsoft.com/dbazure/download/insider/{data.version}/VSCodeUserSetup-arm64-{data.productVersion}.exe',
		'https://vscode.download.prss.microsoft.com/dbazure/download/insider/{data.version}/VSCodeSetup-x64-{data.productVersion}.exe',
		'https://vscode.download.prss.microsoft.com/dbazure/download/insider/{data.version}/VSCodeUserSetup-x64-{data.productVersion}.exe',
	],
});
