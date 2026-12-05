import data from './data.json';
import { useState } from 'react';

export default function ObjectiveTable({objectives})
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

		icon:
		star - new instance can be opened/weekly reward reset

	    keyboard shortcut for changing completion status for selected row(s)
	    - on hover, press F
	--> */}

    return (
        <table id="objectives-table">
			<thead>
				<tr>
					<th className="objectives-type-column">Type</th>
					<th>Name</th>
					<th>Delve Mats</th>
					<th className="objectives-status-column">Status</th>
				</tr>
			</thead>
			<tbody>
				{objectives.map((obj, index) => <ObjectiveItem key={index} obj={obj}/>)}
			</tbody>
	</table>

    );
}

function ObjectiveItem({obj}) {
	const [status, setStatus] = useState(false)

	const typeDict = {
		0: "R1 Dungeon", 
		1: "R2 Dungeon",
		2: "R3 Dungeon",
		3: "R3 PoI"
	}
	const delveInfusion = data.delveInfusions[obj.drop];

	const toggleComplete = () => {
		setStatus(!status);
	}

	return (
		<tr>
			<td>{typeDict[obj.type]}</td>
			<td>{obj.name}</td>
			<td>{obj.drop}<span className="subtext infusion-text" title={data.infusionDescription[delveInfusion]}>{delveInfusion}</span></td>
			<td 
				onClick={toggleComplete}
				className={`${status ? "complete" : "incomplete"}`}
			>
				{status ? "Complete" : "Incomplete"}
			</td>
		</tr>
	);
}