// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
// LabChart major version; missing catalogs answer 403.
const catalog = (major: number) =>
	`https://www.adinstruments.com/LabChart${major}SoftwareUpdateWin.plist`;
const field = (entry: string, key: string) =>
	new RegExp(`<key>${key}</key>\\s*<string>([^<]*)</string>`, 'i').exec(entry)?.[1];

// The newest catalog that lists the package with an English download wins. Some entries have no
// DownloadURL, so `file` names the msi.
function labChart(id: string, file?: string) {
	return defineShard({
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
					if (field(entry, 'ID') !== id || (field(entry, 'LanguageID') ?? '5129') !== '5129')
						continue;
					const version = field(entry, 'Version');
					const path =
						field(entry, 'DownloadURL') ??
						(file && version && `Installers/win/${file}_${version}.msi`);
					if (!path) continue;
					// The catalog version drops the msi ProductVersion build that WinGet uses
					return { version: { source: 'display' }, data: { path } };
				}
			}
			throw new Error(`${id} not found in the LabChart update catalogs`);
		},
		urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
	});
}

export default {
	'ADInstruments.LabChart': labChart('LabChart'),
	'ADInstruments.LabChart.DeviceEnabler.BloodFlowMeter': labChart('Blood FlowMeter'),
	'ADInstruments.LabChart.DeviceEnabler.CODA': labChart('CODADeviceEnabler'),
	'ADInstruments.LabChart.DeviceEnabler.Equivital': labChart('EquivitalLifeMonitor'),
	'ADInstruments.LabChart.DeviceEnabler.HumanNIBP': labChart('HumanNIBPDeviceEnabler'),
	'ADInstruments.LabChart.DeviceEnabler.Kent': labChart('KentDeviceEnabler'),
	'ADInstruments.LabChart.DeviceEnabler.OxfordOptronix': labChart('OxfordOptronix'),
	'ADInstruments.LabChart.DeviceEnabler.PhysioTelConnect': labChart('PhysioTelConnect'),
	'ADInstruments.LabChart.DeviceEnabler.PlaybackFile': labChart('PlaybackFile'),
	'ADInstruments.LabChart.DeviceEnabler.TrignoWireless': labChart(
		'TrignoWirelessSystem',
		'Trigno Wireless',
	),
	'ADInstruments.LabChart.DeviceEnabler.WiiBalanceBoard': labChart('WiiBalanceBoard'),
	'ADInstruments.LabChart.Extension.CardiacAxis': labChart('CardiacAxis'),
	'ADInstruments.LabChart.Extension.ExportQuickTime': labChart('ExportQuickTime'),
	'ADInstruments.LabChart.Extension.GlucoseCalibration': labChart('GlucoseCalibration'),
	'ADInstruments.LabChart.Extension.MultipointCalibration': labChart('MPCalibration'),
	'ADInstruments.LabChart.Extension.NICO': labChart('NICO'),
	'ADInstruments.LabChart.Extension.Scheduler': labChart('Scheduler'),
	'ADInstruments.LabChart.Extension.Telegraph': labChart('Telegraph'),
	'ADInstruments.LabChart.Module.BloodPressure': labChart('BloodPressure'),
	'ADInstruments.LabChart.Module.CardiacOutput': labChart('CardiacOutput'),
	'ADInstruments.LabChart.Module.DMTNormalization': labChart('DMT'),
	'ADInstruments.LabChart.Module.DoseResponse': labChart('DoseResponse'),
	'ADInstruments.LabChart.Module.ECGAnalysis': labChart('ECGAnalysis'),
	'ADInstruments.LabChart.Module.HRV': labChart('HRV'),
	'ADInstruments.LabChart.Module.Metabolic': labChart('Metabolic'),
	'ADInstruments.LabChart.Module.PeakAnalysis': labChart('PeakAnalysis'),
	'ADInstruments.LabChart.Module.PVLoop': labChart('PVLoop'),
	'ADInstruments.LabChart.Module.SpikeHistogram': labChart('SpikeHistogram'),
};
