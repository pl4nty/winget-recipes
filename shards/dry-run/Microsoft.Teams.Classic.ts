import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('Microsoft.Teams.Classic', (version) => [
	`https://statics.teams.cdn.office.net/production-windows/${version}/Teams_windows.exe`,
	`https://statics.teams.cdn.office.net/production-windows-x64/${version}/Teams_windows_x64.exe`,
	`https://statics.teams.cdn.office.net/production-windows-arm64/${version}/Teams_windows_arm64.exe`,
]);
