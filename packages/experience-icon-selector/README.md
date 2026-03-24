# Experience Icon Selector
There are a handful of icons available as part of the Ellucian Design System, but they don't provide nearly enough variety for a large site.  This icon selector provides access to the FontAwesome Free/Pro sets also.  It does not yet support Pro+ but that will likely come in the future

**Free Icon Sets (anyone can use)** 
- regular (default)
- solid
- light
- thin

**Pro Icon Sets (requires a custom kit and kitId to be set)**
- duotone
- sharp
- sharp-duotone

## Usage

### Icon Selector
```Javascript
import {IconSelector} from '@oregon-tech-its/experience-icon-selector';
```

### FontAwesome Icon Renderer
```Javascript
import { FAIcon } from '@oregon-tech-its/experience-icon-selector';
//Basic usage
<FAIcon name="dog" />
//Select a different set
<FAIcon name="dog" iconSet="thin" />
```


## Advanced Usage 
### Configuration for Pro Icon Set Usage
In order to utilize the Pro icon sets, you must configure your own FontAwesome kit on the fontawesome.com website.  In the kit settings, you will need to include the following domains:
- experience-test.elluciancloud.com
- experience.elluciancloud.com

This technically will grant all users of Experience access to your kit. This is potentially a violation of the FontAwesome license, but assuming that we're not actually sharing kits, I would hope they'd extend some grace to the higher ed community until Ellucian supports vanity domains.

```Javascript
configureFontAwesome({kitId: '<your FontAwesome Kit Id>'});
```
### Setting the Default Icon Set
```Javascript
configureFontAwesome({iconSet: 'solid'});
```

### Configuring both
```Javascript
configureFontAwesome({iconSet: 'solid', kitId: '<your FontAwesome Kit Id>'});
```