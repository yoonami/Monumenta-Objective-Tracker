import data from './data.json';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faCompass } from "@fortawesome/free-solid-svg-icons";

export default function ObjectiveTable({objectives, deleteObjective})
{
    {/* <!-- TODO: 
	    allow sorting by region, name, type 
	    have items link to their respective monu wiki page (if they have one; wf...)

	    have some way to get assets for delve mats because pictures are nice

	    color code rows:
	    green - complete
	    red - incomplete

		icon:
		compass red/green to indicate whether a new instance can be opened/weekly reward reset
	--> */}

    return (
		<div id="table-container">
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
					{objectives.map((obj, index) => <ObjectiveItem key={index} index={index} obj={obj} deleteObjective={deleteObjective}/>)}
				</tbody>
			</table>
		</div>
    );
}

function ObjectiveItem({index, obj, deleteObjective}) {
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

	const onDeleteButtonClick = () => {
		deleteObjective(obj.name);
	}

	return (
		<tr className={index % 2 ? "even-row" : "odd-row"}>
			<td>{typeDict[obj.type]}</td>
			<td>{obj.name}</td>
			<td>{obj.drop}<span className="subtext infusion-text" title={data.infusionDescription[delveInfusion]}>{delveInfusion}</span></td>
			<td 
				onClick={toggleComplete}
				className={`status-column ${status ? "complete" : "incomplete"}`}
			>
				{status ? "Complete" : "Incomplete"}
			</td>
			<td>
				{/* <FontAwesomeIcon icon={faCompass}/> */}
				<FontAwesomeIcon className="trash-icon" onClick={onDeleteButtonClick} icon={faTrash}/>
			</td>
		</tr>
	);
}