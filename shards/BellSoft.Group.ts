import { liberica, nik } from '../scripts/shards-lib/BellSoft';

const architectures = { i586: 'x86', amd64: 'x64', aarch64: 'arm64' } as const;
type Name = keyof typeof architectures;

const pages = {
	releaseNotesUrl: 'https://bell-sw.com/pages/liberica-release-notes-{version|+|-}/',
};
const docs = {
	releaseNotesUrl:
		'https://docs.bell-sw.com/liberica-jdk/{data.0.version|+|b}/general/release-notes/',
};

const pin = (...names: Name[]) =>
	names.map((name) => ({ name, overrides: { Architecture: architectures[name] } }));

function latest(
	feature: number,
	bundle: string,
	installers: (Name | ReturnType<typeof pin>[number])[],
	options?: {
		version?: string | { source: 'display' };
		releaseNotes?: { releaseNotesUrl: string };
	},
) {
	const [type, variant] = bundle.split('-');
	const url = (name: Name) =>
		`https://download.bell-sw.com/java/{version}/bellsoft-${type}{version}-windows-${name}${variant ? `-${variant}` : ''}.msi`;
	return defineShard({
		strategy: 'json',
		json: {
			url: `https://api.bell-sw.com/v1/liberica/releases?version-feature=${feature}&version-modifier=latest&os=windows&package-type=msi&bundle-type=${bundle}`,
			path: '0.version',
		},
		urls: installers.map((installer) =>
			typeof installer === 'string'
				? url(installer)
				: { url: url(installer.name), overrides: installer.overrides },
		),
		...options,
	});
}

// `display`: upstream versions are the MSI ProductVersion (11.0.33.10005).
export default {
	'BellSoft.LibericaJDK.8': liberica(8, 'jdk', { display: true, releaseNotes: true }),
	'BellSoft.LibericaJDK.8.Full': liberica(8, 'jdk-full', { display: true, releaseNotes: true }),
	'BellSoft.LibericaJDK.8.Lite': liberica(8, 'jdk-lite', { display: true, releaseNotes: true }),
	'BellSoft.LibericaJDK.11': liberica(11, 'jdk', { display: true, releaseNotes: true }),
	'BellSoft.LibericaJDK.11.Full': liberica(11, 'jdk-full', { display: true, releaseNotes: true }),
	'BellSoft.LibericaJDK.11.Lite': liberica(11, 'jdk-lite', { display: true }),
	'BellSoft.LibericaJDK.12': defineShard({
		strategy: 'json',
		json: {
			url: 'https://api.bell-sw.com/v1/liberica/releases?version-feature=12&version-modifier=latest&os=windows&arch=x86&package-type=msi&bundle-type=jdk',
			path: '0.version',
		},
		urls: [
			'https://download.bell-sw.com/java/{data.0.downloadUrl|https://github.com/bell-sw/Liberica/releases/download/|}',
			'https://download.bell-sw.com/java/{data.1.downloadUrl|https://github.com/bell-sw/Liberica/releases/download/|}',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://bell-sw.com/pages/liberica-release-notes-{version|+|-}/',
		},
	}),
	'BellSoft.LibericaJDK.12.Lite': defineShard({
		strategy: 'json',
		json: {
			url: 'https://api.bell-sw.com/v1/liberica/releases?version-feature=12&version-modifier=latest&os=windows&arch=x86&package-type=msi&bundle-type=jdk-lite',
			path: '0.version',
		},
		urls: [
			{
				url: 'https://download.bell-sw.com/java/{data.1.downloadUrl|https://github.com/bell-sw/Liberica/releases/download/|}',
				overrides: {
					Architecture: 'x86',
				},
			},
			{
				url: 'https://download.bell-sw.com/java/{data.0.downloadUrl|https://github.com/bell-sw/Liberica/releases/download/|}',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: 'https://bell-sw.com/pages/liberica-release-notes-{version|+|-}/',
		},
	}),
	'BellSoft.LibericaJDK.13': latest(13, 'jdk', pin('i586', 'amd64'), { releaseNotes: pages }),
	'BellSoft.LibericaJDK.13.Full': latest(13, 'jdk-full', pin('i586', 'amd64'), {
		releaseNotes: pages,
	}),
	'BellSoft.LibericaJDK.13.Lite': latest(13, 'jdk-lite', pin('i586', 'amd64'), {
		releaseNotes: pages,
	}),
	'BellSoft.LibericaJDK.14': latest(14, 'jdk', pin('amd64'), {
		version: '{version|+|.}',
		releaseNotes: pages,
	}),
	'BellSoft.LibericaJDK.14.Full': latest(14, 'jdk-full', pin('amd64'), {
		version: '{version|+|.}',
		releaseNotes: pages,
	}),
	'BellSoft.LibericaJDK.14.Lite': latest(14, 'jdk-lite', pin('i586', 'amd64'), {
		releaseNotes: pages,
	}),
	'BellSoft.LibericaJDK.15': latest(15, 'jdk', pin('amd64'), {
		version: '{version|+|.}',
		releaseNotes: pages,
	}),
	'BellSoft.LibericaJDK.15.Full': latest(15, 'jdk-full', pin('amd64'), {
		version: '{version|+|.}',
		releaseNotes: pages,
	}),
	'BellSoft.LibericaJDK.15.Lite': latest(15, 'jdk-lite', pin('i586', 'amd64'), {
		releaseNotes: pages,
	}),
	'BellSoft.LibericaJDK.16': latest(16, 'jdk', pin('amd64'), {
		version: '{version|+|.}',
		releaseNotes: pages,
	}),
	'BellSoft.LibericaJDK.16.Full': latest(16, 'jdk-full', pin('amd64'), {
		version: '{version|+|.}',
		releaseNotes: pages,
	}),
	'BellSoft.LibericaJDK.16.Lite': latest(16, 'jdk-lite', pin('i586', 'amd64', 'aarch64'), {
		releaseNotes: pages,
	}),
	'BellSoft.LibericaJDK.17': liberica(17, 'jdk', { display: true, releaseNotes: true }),
	'BellSoft.LibericaJDK.17.Full': liberica(17, 'jdk-full', { display: true, releaseNotes: true }),
	'BellSoft.LibericaJDK.17.Lite': liberica(17, 'jdk-lite', { display: true }),
	'BellSoft.LibericaJDK.18': latest(18, 'jdk', pin('amd64', 'i586', 'aarch64'), {
		version: '{version|+|0}',
		releaseNotes: pages,
	}),
	'BellSoft.LibericaJDK.18.Full': latest(18, 'jdk-full', pin('amd64', 'i586', 'aarch64'), {
		version: '{version|+|0}',
		releaseNotes: pages,
	}),
	'BellSoft.LibericaJDK.18.Lite': latest(18, 'jdk-lite', pin('i586', 'amd64', 'aarch64'), {
		releaseNotes: pages,
	}),
	'BellSoft.LibericaJDK.19': latest(19, 'jdk', ['amd64', 'i586', 'aarch64'], {
		version: { source: 'display' },
		releaseNotes: docs,
	}),
	'BellSoft.LibericaJDK.19.Full': latest(19, 'jdk-full', ['amd64', 'i586', 'aarch64'], {
		version: { source: 'display' },
		releaseNotes: docs,
	}),
	'BellSoft.LibericaJDK.19.Lite': latest(19, 'jdk-lite', ['i586', 'amd64', 'aarch64']),
	'BellSoft.LibericaJDK.20': latest(20, 'jdk', ['amd64', 'i586', 'aarch64'], {
		version: { source: 'display' },
		releaseNotes: docs,
	}),
	'BellSoft.LibericaJDK.20.Full': latest(20, 'jdk-full', ['amd64', 'i586', 'aarch64'], {
		version: { source: 'display' },
		releaseNotes: docs,
	}),
	'BellSoft.LibericaJDK.20.Lite': latest(20, 'jdk-lite', ['i586', 'amd64', 'aarch64'], {
		version: { source: 'display' },
	}),
	'BellSoft.LibericaJDK.21': liberica(21, 'jdk', { display: true, releaseNotes: true }),
	'BellSoft.LibericaJDK.21.Full': liberica(21, 'jdk-full', { display: true, releaseNotes: true }),
	'BellSoft.LibericaJDK.21.Lite': liberica(21, 'jdk-lite', { display: true }),
	'BellSoft.LibericaJDK.22': latest(22, 'jdk', ['amd64', 'aarch64'], {
		version: { source: 'display' },
		releaseNotes: docs,
	}),
	'BellSoft.LibericaJDK.22.Full': latest(22, 'jdk-full', ['amd64', 'aarch64'], {
		version: { source: 'display' },
		releaseNotes: docs,
	}),
	'BellSoft.LibericaJDK.22.Lite': latest(22, 'jdk-lite', ['amd64', 'aarch64'], {
		version: { source: 'display' },
	}),
	'BellSoft.LibericaJDK.23': latest(23, 'jdk', ['amd64', 'aarch64'], {
		version: { source: 'display' },
		releaseNotes: docs,
	}),
	'BellSoft.LibericaJDK.23.Full': latest(23, 'jdk-full', ['amd64', 'aarch64'], {
		version: { source: 'display' },
		releaseNotes: docs,
	}),
	'BellSoft.LibericaJDK.23.Lite': latest(23, 'jdk-lite', ['amd64', 'aarch64']),
	'BellSoft.LibericaJDK.24': latest(24, 'jdk', ['amd64', 'aarch64'], {
		version: { source: 'display' },
	}),
	'BellSoft.LibericaJDK.24.Full': latest(24, 'jdk-full', ['amd64', 'aarch64'], {
		version: { source: 'display' },
	}),
	'BellSoft.LibericaJDK.24.Lite': latest(24, 'jdk-lite', ['amd64', 'aarch64']),
	'BellSoft.LibericaJDK.25': liberica(25, 'jdk', { display: true, releaseNotes: true }),
	'BellSoft.LibericaJDK.25.Full': liberica(25, 'jdk-full', { display: true, releaseNotes: true }),
	'BellSoft.LibericaJDK.25.Lite': liberica(25, 'jdk-lite', { display: true }),
	// Upstream versions are not the MSI ProductVersion (26.0.2.10001) but 26.0.2.101.
	'BellSoft.LibericaJDK.26': liberica(26, 'jdk', { fourPart: true, releaseNotes: true }),
	// Upstream versions are not the MSI ProductVersion (26.0.2.10001) but 26.0.2.101.
	'BellSoft.LibericaJDK.26.Full': liberica(26, 'jdk-full', { fourPart: true, releaseNotes: true }),
	// Upstream versions are not the MSI ProductVersion (26.0.2.10001) but 26.0.2.101.
	'BellSoft.LibericaJDK.26.Lite': liberica(26, 'jdk-lite', { fourPart: true }),
	'BellSoft.LibericaJRE.11': liberica(11, 'jre'),
	'BellSoft.LibericaJRE.11.Full': liberica(11, 'jre-full'),
	'BellSoft.LibericaJRE.13': latest(13, 'jre', ['i586', 'amd64']),
	'BellSoft.LibericaJRE.13.Full': latest(13, 'jre-full', ['i586', 'amd64']),
	'BellSoft.LibericaJRE.14': latest(14, 'jre', ['i586', 'amd64']),
	'BellSoft.LibericaJRE.14.Full': latest(14, 'jre-full', ['i586', 'amd64']),
	'BellSoft.LibericaJRE.15': latest(15, 'jre', ['i586', 'amd64']),
	'BellSoft.LibericaJRE.15.Full': latest(15, 'jre-full', ['i586', 'amd64']),
	'BellSoft.LibericaJRE.16': latest(16, 'jre', ['i586', 'amd64', 'aarch64']),
	'BellSoft.LibericaJRE.16.Full': latest(16, 'jre-full', ['i586', 'amd64', 'aarch64']),
	'BellSoft.LibericaJRE.17': liberica(17, 'jre'),
	'BellSoft.LibericaJRE.17.Full': liberica(17, 'jre-full'),
	'BellSoft.LibericaJRE.18': latest(18, 'jre', ['i586', 'amd64', 'aarch64']),
	'BellSoft.LibericaJRE.18.Full': latest(18, 'jre-full', ['i586', 'amd64', 'aarch64']),
	'BellSoft.LibericaJRE.19': latest(19, 'jre', ['i586', 'amd64', 'aarch64'], {
		version: { source: 'display' },
	}),
	'BellSoft.LibericaJRE.19.Full': latest(19, 'jre-full', ['i586', 'amd64', 'aarch64']),
	'BellSoft.LibericaJRE.20': latest(20, 'jre', ['i586', 'amd64', 'aarch64'], {
		version: { source: 'display' },
	}),
	'BellSoft.LibericaJRE.20.Full': latest(20, 'jre-full', ['i586', 'amd64', 'aarch64']),
	'BellSoft.LibericaJRE.21': liberica(21, 'jre'),
	'BellSoft.LibericaJRE.21.Full': liberica(21, 'jre-full'),
	'BellSoft.LibericaJRE.22': latest(22, 'jre', ['amd64', 'aarch64'], {
		releaseNotes: {
			releaseNotesUrl: 'https://docs.bell-sw.com/liberica-jdk/{version|+|b}/general/release-notes/',
		},
	}),
	'BellSoft.LibericaJRE.22.Full': latest(22, 'jre-full', pin('amd64', 'aarch64')),
	'BellSoft.LibericaJRE.23': latest(23, 'jre', pin('amd64', 'aarch64')),
	'BellSoft.LibericaJRE.23.Full': latest(23, 'jre-full', pin('amd64', 'aarch64')),
	'BellSoft.LibericaJRE.24': latest(24, 'jre', ['amd64', 'aarch64']),
	'BellSoft.LibericaJRE.24.Full': latest(24, 'jre-full', pin('amd64', 'aarch64')),
	'BellSoft.LibericaJRE.26': liberica(26, 'jre'),
	'BellSoft.LibericaJRE.26.Full': liberica(26, 'jre-full'),
	'BellSoft.LibericaNIK.22.JDK11': nik(11, 'standard'),
	'BellSoft.LibericaNIK.22.JDK11.Core': nik(11, 'core'),
	'BellSoft.LibericaNIK.22.JDK11.Full': nik(11, 'full'),
	'BellSoft.LibericaNIK.24.JDK22': nik(22, 'standard'),
	'BellSoft.LibericaNIK.24.JDK22.Full': nik(22, 'full'),
};
