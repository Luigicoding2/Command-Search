export namespace main {
	
	export class Command {
	    name: string;
	    platform: string;
	    category: string;
	    description: string;
	    example: string;
	    explanation: string;
	    risk: string;
	    risk_msg: string;
	
	    static createFrom(source: any = {}) {
	        return new Command(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.name = source["name"];
	        this.platform = source["platform"];
	        this.category = source["category"];
	        this.description = source["description"];
	        this.example = source["example"];
	        this.explanation = source["explanation"];
	        this.risk = source["risk"];
	        this.risk_msg = source["risk_msg"];
	    }
	}

}

