export default function ObjectiveTable()
{
    {/* <!-- TODO: 
	    allow sorting by region, name, type 
	    have items link to their respective monu wiki page (if they have one; wf...)
	    rewards should have subtext with delve infusion stat associated it

	    have some way to get assets for delve mats because pictures are nice
	    and for the objective names, have a icon of the associated fragment

	    color code rows:
	    green - complete
	    red - incomplete

	    keyboard shortcut for changing completion status for selected row(s)
	    - on hover, press F
	--> */}

    return (
        <table id="objectives-table">
			<thead>
				<tr>
					<th>Region</th>
					<th>Name</th>
					<th>Type</th>
					<th>Reset</th>
					<th>Delve Mats</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td>Kings Valley</td>
					<td>Vernal Nightmare</td>
					<td>Dungeon</td>
					<td>Weekly</td>
					<td>Season's Wrath <span className="infusion-text">Choler</span></td>
				</tr>
				<tr>
					<td>Celsian Isles</td>
					<td>The Fallen Forum</td>
					<td>Dungeon</td>
					<td>Weekly</td>
					<td>Binah Leaf <a href="https://monumenta.wiki.gg/Delve_Infusions#Understanding" target="_blank" className="infusion-text" title="All non-Delve Infusions you are currently benefitting from gain (0.2 * level) levels.">Understanding</a></td>
				</tr>
				<tr>
					<td>Architects Ring</td>
					<td>Starbound Sanctuary</td>
					<td>Point of Interest</td>
					<td>Weekly</td>
					<td>Dust of the Herald <a href="https://monumenta.wiki.gg/wiki/Delve_Infusions#Celestial" target="_blank" className="infusion-text" title="Deal (1.5% * level) additional damage to mobs that are at a higher elevation than you.">Celestial</a></td>
				</tr>
			</tbody>
	</table>

    );
}