import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  /* change to ul, li */
  /*   const ul = document.createElement('ul');
    [...block.children].forEach((row) => {
      const li = document.createElement('li');
      while (row.firstElementChild) li.append(row.firstElementChild);
      [...li.children].forEach((div) => {
        if (div.children.length === 1 && div.querySelector('picture')) div.className = 'cards-card-image';
        else div.className = 'cards-card-body';
      });
      ul.append(li);
    });
    ul.querySelectorAll('picture > img').forEach((img) => img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }])));
    block.replaceChildren(ul); */

  block.innerHTML = `<div class="promo-banner with-image">
  <div class="promo-left background qantas-brand-red" data-testid="promobanner-left-section">
    
    <div class="promo-body-section">
    <div class="combobox-container">
      <label class="combobox-label body-02" for="combobox-ajvhc6fd7" data-testid="combobox-label">
        Departing from
      </label>
      <div class="combobox-wrapper">
        <div class="combobox">
          <span class="plane-icon" aria-hidden="true"></span>
          <input 
            id="combobox-ajvhc6fd7" 
            data-testid="combobox-input" 
            class="combobox-input body-02" 
            type="text" 
            role="combobox" 
            aria-autocomplete="both" 
            aria-expanded="true" 
            aria-controls="combobox-ajvhc6fd7-listbox" 
            aria-activedescendant="" 
            placeholder="Select departure city">
          <div class="combobox-buttons">
            <button 
              type="button" 
              class="clear-button" 
              data-testid="clear-button" 
              aria-label="Clear selection">
              <span class="clear-icon" aria-hidden="true"></span>
            </button>
            <button 
              type="button" 
              class="dropdown-toggle" 
              data-testid="dropdown-toggle" 
              tabindex="-1" 
              aria-label="Hide departure city list" 
              aria-expanded="true" 
              aria-controls="combobox-ajvhc6fd7-listbox">
              <span class="dropdown-icon rotated" aria-hidden="true"></span>
            </button>
          </div>
        </div>
        <div 
          id="combobox-ajvhc6fd7-listbox" 
          class="listbox body-02" 
          role="listbox" 
          aria-label="Departure cities" 
          data-testid="combobox-listbox">
          <ul>
            <li id="option-ADL" role="option" aria-selected="false" class="list-item">
              Adelaide
              <div class="badge">ADL</div>
            </li>
            <li id="option-ABX" role="option" aria-selected="false" class="list-item">
              Albury
              <div class="badge">ABX</div>
            </li>
            <li id="option-ASP" role="option" aria-selected="false" class="list-item">
              Alice Springs
              <div class="badge">ASP</div>
            </li>
            <li id="option-ARM" role="option" aria-selected="false" class="list-item">
              Armidale
              <div class="badge">ARM</div>
            </li>
            <li id="option-AYQ" role="option" aria-selected="false" class="list-item">
              Ayers Rock (Uluru)
              <div class="badge">AYQ</div>
            </li>
            <li id="option-BNK" role="option" aria-selected="false" class="list-item">
              Ballina (Byron)
              <div class="badge">BNK</div>
            </li>
            <li id="option-BCI" role="option" aria-selected="false" class="list-item">
              Barcaldine
              <div class="badge">BCI</div>
            </li>
            <li id="option-BXG" role="option" aria-selected="false" class="list-item">
              Bendigo
              <div class="badge">BXG</div>
            </li>
            <li id="option-ZBL" role="option" aria-selected="false" class="list-item">
              Biloela (Thangool)
              <div class="badge">ZBL</div>
            </li>
            <li id="option-BKQ" role="option" aria-selected="false" class="list-item">
              Blackall
              <div class="badge">BKQ</div>
            </li>
            <li id="option-BNE" role="option" aria-selected="false" class="list-item">
              Brisbane
              <div class="badge">BNE</div>
            </li>
            <li id="option-BHQ" role="option" aria-selected="false" class="list-item">
              Broken Hill
              <div class="badge">BHQ</div>
            </li>
            <li id="option-BME" role="option" aria-selected="false" class="list-item">
              Broome
              <div class="badge">BME</div>
            </li>
            <li id="option-BDB" role="option" aria-selected="false" class="list-item">
              Bundaberg
              <div class="badge">BDB</div>
            </li>
            <li id="option-BWT" role="option" aria-selected="false" class="list-item">
              Burnie
              <div class="badge">BWT</div>
            </li>
            <li id="option-BQB" role="option" aria-selected="false" class="list-item">
              Busselton
              <div class="badge">BQB</div>
            </li>
            <li id="option-CNS" role="option" aria-selected="false" class="list-item">
              Cairns
              <div class="badge">CNS</div>
            </li>
            <li id="option-CBR" role="option" aria-selected="false" class="list-item">
              Canberra
              <div class="badge">CBR</div>
            </li>
            <li id="option-CNJ" role="option" aria-selected="false" class="list-item">
              Cloncurry
              <div class="badge">CNJ</div>
            </li>
            <li id="option-CFS" role="option" aria-selected="false" class="list-item">
              Coffs Harbour
              <div class="badge">CFS</div>
            </li>
            <li id="option-DRW" role="option" aria-selected="false" class="list-item">
              Darwin
              <div class="badge">DRW</div>
            </li>
            <li id="option-DPO" role="option" aria-selected="false" class="list-item">
              Devonport
              <div class="badge">DPO</div>
            </li>
            <li id="option-DBO" role="option" aria-selected="false" class="list-item">
              Dubbo
              <div class="badge">DBO</div>
            </li>
            <li id="option-EMD" role="option" aria-selected="false" class="list-item">
              Emerald
              <div class="badge">EMD</div>
            </li>
            <li id="option-LEA" role="option" aria-selected="false" class="list-item">
              Exmouth (Learmonth)
              <div class="badge">LEA</div>
            </li>
            <li id="option-HVB" role="option" aria-selected="false" class="list-item">
              Fraser Coast (Hervey Bay)
              <div class="badge">HVB</div>
            </li>
            <li id="option-GET" role="option" aria-selected="false" class="list-item">
              Geraldton
              <div class="badge">GET</div>
            </li>
            <li id="option-GLT" role="option" aria-selected="false" class="list-item">
              Gladstone
              <div class="badge">GLT</div>
            </li>
            <li id="option-OOL" role="option" aria-selected="false" class="list-item">
              Gold Coast (Coolangatta)
              <div class="badge">OOL</div>
            </li>
            <li id="option-GOV" role="option" aria-selected="false" class="list-item">
              Gove (Nhulunbuy)
              <div class="badge">GOV</div>
            </li>
            <li id="option-GFF" role="option" aria-selected="false" class="list-item">
              Griffith
              <div class="badge">GFF</div>
            </li>
            <li id="option-GTE" role="option" aria-selected="false" class="list-item">
              Groote Eylandt
              <div class="badge">GTE</div>
            </li>
            <li id="option-HTI" role="option" aria-selected="false" class="list-item">
              Hamilton Island
              <div class="badge">HTI</div>
            </li>
            <li id="option-HIS" role="option" aria-selected="false" class="list-item">
              Hayman Island
              <div class="badge">HIS</div>
            </li>
            <li id="option-HBA" role="option" aria-selected="false" class="list-item">
              Hobart
              <div class="badge">HBA</div>
            </li>
            <li id="option-HID" role="option" aria-selected="false" class="list-item">
              Horn Island
              <div class="badge">HID</div>
            </li>
            <li id="option-KGI" role="option" aria-selected="false" class="list-item">
              Kalgoorlie
              <div class="badge">KGI</div>
            </li>
            <li id="option-KGC" role="option" aria-selected="false" class="list-item">
              Kangaroo Island (Kingscote)
              <div class="badge">KGC</div>
            </li>
            <li id="option-KTA" role="option" aria-selected="false" class="list-item">
              Karratha
              <div class="badge">KTA</div>
            </li>
            <li id="option-KNX" role="option" aria-selected="false" class="list-item">
              Kununurra
              <div class="badge">KNX</div>
            </li>
            <li id="option-LST" role="option" aria-selected="false" class="list-item">
              Launceston
              <div class="badge">LST</div>
            </li>
            <li id="option-LRE" role="option" aria-selected="false" class="list-item">
              Longreach
              <div class="badge">LRE</div>
            </li>
            <li id="option-LDH" role="option" aria-selected="false" class="list-item">
              Lord Howe Island
              <div class="badge">LDH</div>
            </li>
            <li id="option-MKY" role="option" aria-selected="false" class="list-item">
              Mackay
              <div class="badge">MKY</div>
            </li>
            <li id="option-MEL" role="option" aria-selected="false" class="list-item">
              Melbourne (Tullamarine)
              <div class="badge">MEL</div>
            </li>
            <li id="option-MIM" role="option" aria-selected="false" class="list-item">
              Merimbula
              <div class="badge">MIM</div>
            </li>
            <li id="option-MQL" role="option" aria-selected="false" class="list-item">
              Mildura
              <div class="badge">MQL</div>
            </li>
            <li id="option-WLE" role="option" aria-selected="false" class="list-item">
              Miles
              <div class="badge">WLE</div>
            </li>
            <li id="option-MOV" role="option" aria-selected="false" class="list-item">
              Moranbah
              <div class="badge">MOV</div>
            </li>
            <li id="option-MRZ" role="option" aria-selected="false" class="list-item">
              Moree
              <div class="badge">MRZ</div>
            </li>
            <li id="option-MGB" role="option" aria-selected="false" class="list-item">
              Mount Gambier
              <div class="badge">MGB</div>
            </li>
            <li id="option-ISA" role="option" aria-selected="false" class="list-item">
              Mount Isa
              <div class="badge">ISA</div>
            </li>
            <li id="option-NTL" role="option" aria-selected="false" class="list-item">
              Newcastle (Williamtown)
              <div class="badge">NTL</div>
            </li>
            <li id="option-ZNE" role="option" aria-selected="false" class="list-item">
              Newman
              <div class="badge">ZNE</div>
            </li>
            <li id="option-OLP" role="option" aria-selected="false" class="list-item">
              Olympic Dam
              <div class="badge">OLP</div>
            </li>
            <li id="option-ONS" role="option" aria-selected="false" class="list-item">
              Onslow
              <div class="badge">ONS</div>
            </li>
            <li id="option-OAG" role="option" aria-selected="false" class="list-item">
              Orange
              <div class="badge">OAG</div>
            </li>
            <li id="option-PBO" role="option" aria-selected="false" class="list-item">
              Paraburdoo
              <div class="badge">PBO</div>
            </li>
            <li id="option-PER" role="option" aria-selected="true" class="list-item selected">
              Perth
              <div class="badge">PER</div>
            </li>
            <li id="option-PHE" role="option" aria-selected="false" class="list-item">
              Port Hedland
              <div class="badge">PHE</div>
            </li>
            <li id="option-PLO" role="option" aria-selected="false" class="list-item">
              Port Lincoln
              <div class="badge">PLO</div>
            </li>
            <li id="option-PQQ" role="option" aria-selected="false" class="list-item">
              Port Macquarie
              <div class="badge">PQQ</div>
            </li>
            <li id="option-ULP" role="option" aria-selected="false" class="list-item">
              Quilpie
              <div class="badge">ULP</div>
            </li>
            <li id="option-ROK" role="option" aria-selected="false" class="list-item">
              Rockhampton
              <div class="badge">ROK</div>
            </li>
            <li id="option-OOM" role="option" aria-selected="false" class="list-item">
              Snowy Mountains (Cooma)
              <div class="badge">OOM</div>
            </li>
            <li id="option-MCY" role="option" aria-selected="false" class="list-item">
              Sunshine Coast (Maroochydore)
              <div class="badge">MCY</div>
            </li>
            <li id="option-SYD" role="option" aria-selected="false" class="list-item">
              Sydney
              <div class="badge">SYD</div>
            </li>
            <li id="option-TMW" role="option" aria-selected="false" class="list-item">
              Tamworth
              <div class="badge">TMW</div>
            </li>
            <li id="option-WTB" role="option" aria-selected="false" class="list-item">
              Toowoomba (Brisbane West Wellcamp)
              <div class="badge">WTB</div>
            </li>
            <li id="option-TSV" role="option" aria-selected="false" class="list-item">
              Townsville
              <div class="badge">TSV</div>
            </li>
            <li id="option-WGA" role="option" aria-selected="false" class="list-item">
              Wagga Wagga
              <div class="badge">WGA</div>
            </li>
            <li id="option-WEI" role="option" aria-selected="false" class="list-item">
              Weipa
              <div class="badge">WEI</div>
            </li>
            <li id="option-PPP" role="option" aria-selected="false" class="list-item">
              Whitsunday Coast (Proserpine)
              <div class="badge">PPP</div>
            </li>
            <li id="option-WYA" role="option" aria-selected="false" class="list-item">
              Whyalla
              <div class="badge">WYA</div>
            </li>
          </ul>
          <div 
            id="airport-picker-announcement" 
            class="visually-hidden" 
            data-testid="airport-picker-announcement" 
            role="status"
            aria-atomic="true">
            74&nbsp;results&nbsp;available.
          </div>
        </div>
      </div>
    </div>
    </div>
    </div>
  `;
}
