function openJDK(major: string) {
	return defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [
				`https://aka.ms/download-jdk/microsoft-jdk-${major}-windows-x64.msi`,
				`https://aka.ms/download-jdk/microsoft-jdk-${major}-windows-aarch64.msi`,
			],
			regex: new RegExp(String.raw`microsoft-jdk-(${major}(?:\.\d+)+)(?:-\d+)?-windows`, 'i'),
		},
		version: {
			source: 'display',
		},
	});
}

export default {
	'Microsoft.OpenJDK.11': openJDK('11'),
	'Microsoft.OpenJDK.17': openJDK('17'),
	'Microsoft.OpenJDK.21': openJDK('21'),
	'Microsoft.OpenJDK.25': openJDK('25'),
};
