export default defineShard({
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
});
