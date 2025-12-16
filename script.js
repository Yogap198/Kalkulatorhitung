function switchPage(id){
    document.querySelectorAll('.page').forEach(p=>p.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
}

function rupiah(n){
    return "Rp " + n.toLocaleString("id-ID");
}

function calculateHPP(){
    const bahan = Number(document.getElementById('hpp-bahan').value)||0;
    const gaji  = Number(document.getElementById('hpp-gaji').value)||0;
    const lain  = Number(document.getElementById('hpp-lain').value)||0;
    const qty   = Number(document.getElementById('hpp-qty').value)||1;

    const total = bahan+gaji+lain;
    const hpp = total/qty;

    display-hpp-unit.innerText = "HPP: "+rupiah(hpp);
    display-hpp-total.innerText = "Total: "+rupiah(total);
    result-hpp.classList.remove('hidden');
}

function calculatePrice(){
    const hpp = Number(price-hpp.value)||0;
    const m   = Number(price-margin.value)||0;

    const profit = hpp*m/100;
    const jual = hpp+profit;

    display-price-final.innerText = "Harga: "+rupiah(jual);
    display-price-profit.innerText = "Untung: "+rupiah(profit);
    result-price.classList.remove('hidden');
}

function exportPDF(id,name){
    html2pdf().from(document.getElementById(id))
    .set({ filename:name+'.pdf', jsPDF:{format:'a6'} })
    .save();
}