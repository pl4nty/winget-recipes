import { nextVersion } from '../../scripts/shards-lib/nextVersion';

const ivona = (language: string) =>
	nextVersion(`VisionAid.IvonaVoicePack.${language}`, (version) => [
		`https://visoftware.blob.core.windows.net/voices/windows/v2/VisionAid%20${language.replace('.', '%20-%20')}%20Ivona%20Voice%20Pack%20Setup%20${version}.exe`,
	]);

export default {
	'VisionAid.IvonaVoicePack.Danish': ivona('Danish'),
	'VisionAid.IvonaVoicePack.Dutch': ivona('Dutch'),
	'VisionAid.IvonaVoicePack.English.American': ivona('English.American'),
	'VisionAid.IvonaVoicePack.English.British': ivona('English.British'),
	'VisionAid.IvonaVoicePack.English.Other': ivona('English.Other'),
	'VisionAid.IvonaVoicePack.French': ivona('French'),
	'VisionAid.IvonaVoicePack.German': ivona('German'),
	'VisionAid.IvonaVoicePack.Italian': ivona('Italian'),
	'VisionAid.IvonaVoicePack.Norwegian': ivona('Norwegian'),
	'VisionAid.IvonaVoicePack.Polish': ivona('Polish'),
	'VisionAid.IvonaVoicePack.Portuguese': ivona('Portuguese'),
	'VisionAid.IvonaVoicePack.Romanian': ivona('Romanian'),
	'VisionAid.IvonaVoicePack.Russian': ivona('Russian'),
	'VisionAid.IvonaVoicePack.Spanish': ivona('Spanish'),
	'VisionAid.IvonaVoicePack.Swedish': ivona('Swedish'),
	'VisionAid.IvonaVoicePack.Turkish': ivona('Turkish'),
	'VisionAid.IvonaVoicePack.Welsh': ivona('Welsh'),
};
