# API Integration Rules


Create separate API layer:


src/services/

auth.service.ts

medicine.service.ts

assistant.service.ts

alert.service.ts



Example:


medicine.service.ts


scanMedicine(image)

calls:


POST /api/medicine/scan



Response:


{
 id:"",
 medicineName:"",
 status:"verified",
 confidence:95,
 manufacturer:"",
 warnings:[]
}