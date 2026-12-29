function cinema4D(year: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.maxon.net/en/downloads/cinema-4d-${year}-downloads`,
			regex:
				/installer\/windows\/maxon\/cinema4d\/releases\/(?<version>\d+(?:\.\d+)+)\/(?<file>Cinema4D_\d+_[\d.]+_Win\.exe)/i,
		},
		urls: [
			'https://mx-app-blob-prod.maxon.net/mx-package-production/installer/windows/maxon/cinema4d/releases/{version}/{captures.file}',
		],
	});
}

export default {
	'Maxon.Cinema4D.2024': cinema4D('2024'),
	'Maxon.Cinema4D.2025': cinema4D('2025'),
	'Maxon.Cinema4D.2026': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.maxon.net/en/downloads/cinema-4d-2026-downloads',
			regex:
				/installer\/windows\/maxon\/cinema4d\/releases\/(?<version>\d+(?:\.\d+)+)\/(?<file>Cinema4D_\d+_[\d.]+_Win\.exe)/i,
		},
		urls: [
			'https://mx-app-blob-prod.maxon.net/mx-package-production/installer/windows/maxon/cinema4d/releases/{version}/{captures.file}',
			{
				url: 'https://mx-app-blob-prod.maxon.net/mx-package-production/installer/winarm/maxon/cinema4d/releases/{version}/{captures.file|_Win.exe|_WinArm.exe}',
				overrides: {
					Architecture: 'arm64',
				},
			},
		],
	}),
};
