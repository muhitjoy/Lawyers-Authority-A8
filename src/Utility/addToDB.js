export const getStoredLawyer = () => {
    const storedLawyerSTR = localStorage.getItem("readList");
    if (storedLawyerSTR) {
        const storedLawyerData = JSON.parse(storedLawyerSTR);
       
        return storedLawyerData.map(id => parseInt(id));
    } else {
        return [];
    }
};

export const addToStoredDb = (id) => {
    const lawyerId = parseInt(id); 
    const storedLawyerData = getStoredLawyer();

    if (storedLawyerData.includes(lawyerId)) {
        
        return;
    } else {
        storedLawyerData.push(lawyerId);
        localStorage.setItem("readList", JSON.stringify(storedLawyerData));
    }
};

export const removeFromStoreDb = (id) => {
    const lawyerId = parseInt(id); 
    const storedLawyerData = getStoredLawyer();
    const updatedData = storedLawyerData.filter(item => item !== lawyerId);
    localStorage.setItem("readList", JSON.stringify(updatedData));
};
