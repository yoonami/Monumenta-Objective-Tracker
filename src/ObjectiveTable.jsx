import data from './data.json';
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faCompass } from "@fortawesome/free-solid-svg-icons";

const typeDict = {
	0: "R1 Dungeon", 
	1: "R2 Dungeon",
	2: "R3 Dungeon",
	3: "R3 PoI"
}

const newInstanceAvailable = (creationDate, resetDate) => {
	let lowerbound = new Date(resetDate);
	lowerbound.setDate(lowerbound.getDate() - 7);
	return creationDate >= lowerbound && creationDate < resetDate;
}

export default function ObjectiveTable({nextReset, objectiveItems, updateObjective, deleteObjective})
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
						<th></th>
					</tr>
				</thead>
				<tbody>
					{objectiveItems.map((item, index) => {
						const objData = data.objectives.find((obj) => obj.name === item.name);
						return <ObjectiveItem 
									key={index} 
									index={index} 
									item={item} 
									objData={objData} 
									updateObjective={updateObjective} 
									deleteObjective={deleteObjective}
									nextReset={nextReset}
								/>
					})}
				</tbody>
			</table>
		</div>
    );
}

function ObjectiveItem({index, item, objData, updateObjective, deleteObjective, nextReset}) {
	const [status, setStatus] = useState(item.completion);
	/** 
	 * A date object that has been saved to localStorage becomes a string;
	 * it is necessary to create a new Date object so that it can be compared
	 * to other Date objects 
	 */
	const dateCreated = new Date(item.time);

	const delveInfusion = data.delveInfusions[objData.drop];

	const toggleComplete = () => {
		let newStatus = !status;
		updateObjective({...item, completion: newStatus});
		setStatus(newStatus);
	}

	const onDeleteButtonClick = () => {
		deleteObjective(objData.name);
	}

	return (
		<tr className={index % 2 ? "even-row" : "odd-row"}>
			<td>{typeDict[objData.type]}</td>
			<td>{objData.name}</td>
			<td>{objData.drop}<span className="subtext infusion-text" title={data.infusionDescription[delveInfusion]}>{delveInfusion}</span></td>
			<td 
				onClick={toggleComplete}
				className={`status-column ${status ? "complete" : "incomplete"}`}
			>
				{status ? "Complete" : "Incomplete"}
			</td>
			<td>
				{newInstanceAvailable(dateCreated, nextReset) ? 
				<FontAwesomeIcon style={{color: 'red'}} icon={faCompass}/>:
				<FontAwesomeIcon style={{color: 'green'}} icon={faCompass}/>}
				<FontAwesomeIcon className="trash-icon" onClick={onDeleteButtonClick} icon={faTrash}/>
			</td>
		</tr>
	);
}