const catalog = (major: number) =>
	`https://www.adinstruments.com/LabChart${major}SoftwareUpdateWin.plist`;
const field = (entry: string, key: string) =>
	new RegExp(`<key>${key}</key>\\s*<string>([^<]*)</string>`, 'i').exec(entry)?.[1];

export default {
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the application with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'LabChart' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('LabChart not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.DeviceEnabler.BloodFlowMeter': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'Blood FlowMeter' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('Blood FlowMeter not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.DeviceEnabler.CODA': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'CODADeviceEnabler' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('CODADeviceEnabler not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.DeviceEnabler.Equivital': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'EquivitalLifeMonitor' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('EquivitalLifeMonitor not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.DeviceEnabler.HumanNIBP': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'HumanNIBPDeviceEnabler' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('HumanNIBPDeviceEnabler not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.DeviceEnabler.Kent': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'KentDeviceEnabler' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('KentDeviceEnabler not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.DeviceEnabler.OxfordOptronix': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'OxfordOptronix' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('OxfordOptronix not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.DeviceEnabler.PhysioTelConnect': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'PhysioTelConnect' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('PhysioTelConnect not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.DeviceEnabler.PlaybackFile': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'PlaybackFile' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('PlaybackFile not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins;
	// the Trigno entry omits DownloadURL, so its file name is built from the catalog version as the CDN names it.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.DeviceEnabler.TrignoWireless': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'TrignoWirelessSystem' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path =
						field(entry, 'DownloadURL') ??
						(field(entry, 'Version') &&
							`Installers/win/Trigno Wireless_${field(entry, 'Version')}.msi`);
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('TrignoWirelessSystem not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.DeviceEnabler.WiiBalanceBoard': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'WiiBalanceBoard' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('WiiBalanceBoard not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Extension.CardiacAxis': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'CardiacAxis' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('CardiacAxis not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Extension.ExportQuickTime': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'ExportQuickTime' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('ExportQuickTime not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Extension.GlucoseCalibration': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'GlucoseCalibration' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('GlucoseCalibration not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Extension.MultipointCalibration': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'MPCalibration' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('MPCalibration not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Extension.NICO': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (field(entry, 'ID') !== 'NICO' || (field(entry, 'LanguageID') ?? '5129') !== '5129')
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('NICO not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Extension.Scheduler': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'Scheduler' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('Scheduler not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Extension.Telegraph': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'Telegraph' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('Telegraph not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Module.BloodPressure': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'BloodPressure' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('BloodPressure not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Module.CardiacOutput': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'CardiacOutput' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('CardiacOutput not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Module.DMTNormalization': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (field(entry, 'ID') !== 'DMT' || (field(entry, 'LanguageID') ?? '5129') !== '5129')
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('DMT not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Module.DoseResponse': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'DoseResponse' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('DoseResponse not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Module.ECGAnalysis': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'ECGAnalysis' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('ECGAnalysis not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Module.HRV': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (field(entry, 'ID') !== 'HRV' || (field(entry, 'LanguageID') ?? '5129') !== '5129')
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('HRV not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Module.Metabolic': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'Metabolic' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('Metabolic not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Module.PeakAnalysis': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'PeakAnalysis' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('PeakAnalysis not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Module.PVLoop': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (field(entry, 'ID') !== 'PVLoop' || (field(entry, 'LanguageID') ?? '5129') !== '5129')
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('PVLoop not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
	// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
	// LabChart major version; missing catalogs answer 403.
	// The newest catalog that lists the add-on with an English download wins.
	// The catalog version drops the msi ProductVersion build that WinGet uses
	'ADInstruments.LabChart.Module.SpikeHistogram': defineShard({
		strategy: async () => {
			const catalogs: string[] = [];
			for (let major = 1; major <= 99; major++) {
				const response = await fetch(catalog(major));
				if (response.ok) catalogs.unshift(await response.text());
				else if (response.status !== 403 && response.status !== 404)
					throw new Error(`${catalog(major)}: ${response.status}`);
				else if (catalogs.length) break;
			}

			for (const plist of catalogs) {
				for (const entry of plist.split(/<\/dict>/i)) {
					if (
						field(entry, 'ID') !== 'SpikeHistogram' ||
						(field(entry, 'LanguageID') ?? '5129') !== '5129'
					)
						continue;
					const path = field(entry, 'DownloadURL');
					if (!path) continue;

					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error('SpikeHistogram not found in the LabChart update catalogs');
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	}),
};
