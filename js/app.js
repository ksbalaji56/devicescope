import { initDevice } from "./modules/device.js";
import { initJournal } from "./modules/journal.js";
import { initSensors } from "./modules/sensors.js";
import { initTests } from "./modules/tests.js";
initDevice();initJournal();initSensors();initTests();
const tabs=document.querySelectorAll("[data-tab]");
tabs.forEach(button=>button.addEventListener("click",()=>{tabs.forEach(b=>b.classList.toggle("active",b===button));document.querySelectorAll(".panel").forEach(p=>p.classList.add("hidden"));document.getElementById(button.dataset.tab).classList.remove("hidden")}));
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));