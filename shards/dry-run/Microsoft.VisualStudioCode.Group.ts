export default {
	'Microsoft.VisualStudioCode': defineShard({
		strategy: async () => {
			const { version: commit, productVersion: version } = await fetch(
				'https://update.code.visualstudio.com/api/update/win32-x64-user/stable/latest',
			).then((response) => response.json());
			const [major, minor] = version.split('.');

			return { version, data: { commit, major, minor } };
		},
		urls: ({ version, data: { commit } }) => [
			`https://vscode.download.prss.microsoft.com/dbazure/download/stable/${commit}/VSCodeUserSetup-x64-${version}.exe`,
			`https://vscode.download.prss.microsoft.com/dbazure/download/stable/${commit}/VSCodeSetup-x64-${version}.exe`,
			`https://vscode.download.prss.microsoft.com/dbazure/download/stable/${commit}/VSCodeUserSetup-arm64-${version}.exe`,
			`https://vscode.download.prss.microsoft.com/dbazure/download/stable/${commit}/VSCodeSetup-arm64-${version}.exe`,
		],
		releaseNotes: ({ data: { major, minor } }) => ({
			releaseNotesUrl: `https://code.visualstudio.com/updates/v${major}_${minor}`,
		}),
	}),
	'Microsoft.VisualStudioCode.CLI': defineShard({
		strategy: 'json',
		json: {
			url: 'https://update.code.visualstudio.com/api/update/cli-win32-x64/stable/latest',
			path: 'productVersion',
		},
		urls: [
			'https://vscode.download.prss.microsoft.com/dbazure/download/stable/{data.version}/vscode_cli_win32_arm64_cli.zip',
			'url',
		],
	}),
	'Microsoft.VisualStudioCode.Insiders': defineShard({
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
	}),
	'Microsoft.VisualStudioCode.Insiders.CLI': defineShard({
		strategy: 'json',
		json: {
			url: 'https://update.code.visualstudio.com/api/update/cli-win32-x64/insider/latest',
			path: 'productVersion',
		},
		versionRemove: '-insider',
		urls: [
			'https://vscode.download.prss.microsoft.com/dbazure/download/insider/{data.version}/vscode_cli_win32_arm64_cli.zip',
			'url',
		],
	}),
};
