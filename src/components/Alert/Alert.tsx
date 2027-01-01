// success - porbably green
// warning-yellowish
// danger - red
// info - lighter background


type SeverityType = "success" | "warning" | "danger" | "info" | "undefined"

interface AlertData {
    title?: string;
    body?: string;
    severity?: SeverityType;
}


function Alert({
    title = "Warning!", 
    body = "All your Base are belong to us!", 
    severity ="info"

}: AlertData) {
//this is where the brains of the component is

const severityColors = (severity: SeverityType = undefined): string =>{
    if(severity === "success"){
        return "bg-emerald-500/50 border-emerald-300";
    } else if( severity === "info"){
        return "bg-white/75 border-white text-slate-800";

    }else if (severity ==="warning"){
        return "bg-amber-200/75 border-amber-300 text-slate-900";
    }else if (severity === "danger"){
        return "bg-red-800/75 border-red-500";
    }
        return "some sensible default classes";
};

//this is where the visible part of the component is
    return(
        <section 
            className = {
            `px-3 py-1 border-solid border-2 border rounded-lg mb-2 ${severityColors(severity)}`
            }>
>            <h3 className="text-xl font-bold italic">{title}</h3>
            <p className ="italic text-sm">{body} </p>
        </section>
    );
}

export default Alert;