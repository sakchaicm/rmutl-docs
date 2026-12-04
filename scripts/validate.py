from pathlib import Path
import csv, collections, yaml, jsonschema, re
p=Path(__file__).resolve().parents[1]
def rows(f):
 with (p/f).open(encoding='utf-8-sig',newline='') as h: return list(csv.DictReader(h))
def check(name,condition):
 if not condition: raise AssertionError(name)
 print('PASS',name)
a=rows('inventory/content-inventory.csv'); ids={r['inventory_id'] for r in a}
check('V01 inventory IDs/counts',len(ids)==len(a)==74 and collections.Counter(r['source_id'] for r in a)=={'SRC-01':60,'SRC-02':14})
check('V02 all publication HOLD',all(r['publication']=='HOLD' and r['owner_approval']=='PENDING' for r in a))
check('V03 evidence classification',collections.Counter(r['content_class'] for r in a)=={'VERIFIED_EXISTING':18,'UNVERIFIED_CONTENT':55,'RESTRICTED_CANDIDATE':1})
check('V04 migration covers inventory', {r['inventory_id'] for r in rows('inventory/migration-decision.csv')}==ids)
check('V05 evidence covers inventory',{r['id'] for r in rows('evidence/source-evidence.csv')}==ids)
check('V06 legacy subset',{r['inventory_id'] for r in rows('inventory/legacy-register.csv')}=={r['inventory_id'] for r in a if r['migration_candidate']=='ARCHIVE'})
check('V07 exact duplicate URL',next(r['target_url'] for r in a if r['inventory_id']=='A035')==next(r['target_url'] for r in a if r['inventory_id']=='H010'))
r=rows('validation/rtm.csv'); t=rows('validation/acceptance.csv'); check('V08 RTM 32 one-to-one',len(r)==len(t)==32 and len({x['requirement_id'] for x in r})==32 and {(x['requirement_id'],x['acceptance_id']) for x in r}=={(x['requirement_id'],x['acceptance_id']) for x in t})
check('V09 no runtime claims',all(x['status']=='NOT_RUN' and not x['evidence_ref'] for x in t))
s=yaml.safe_load((p/'schema/metadata.schema.yaml').read_text()); jsonschema.Draft202012Validator.check_schema(s); v=jsonschema.Draft202012Validator(s,format_checker=jsonschema.FormatChecker()); templates=list((p/'templates').glob('*.md')); fixtures=[yaml.safe_load(x.read_text().split('---',2)[1]) for x in templates if x.read_text().startswith('---')]
check('V10 15 draft templates schema-valid',len(fixtures)==15 and all(v.is_valid(x) and x['visibility']=='internal' and x['status']=='draft' for x in fixtures))
bad=dict(fixtures[0],status='approved'); check('V11 missing approval negative fixture rejected',not v.is_valid(bad))
check('V12 search fixtures reference actual IDs',len(rows('validation/search-cases.csv'))==30 and all(x['expected_source_candidate'] in ids and x['status']=='NOT_RUN' for x in rows('validation/search-cases.csv')))
check('V13 12 corrections open',len(rows('validation/correction-register.csv'))==12 and all(x['status']=='OPEN' for x in rows('validation/correction-register.csv')))
check('V14 proposed separate',all(x['class']=='PROPOSED' for x in rows('inventory/proposed-content.csv')))
# Verify required files and README relative links
check('V15 core files and README links',all((p/x).exists() for x in ['CONTEXT.md','AGENTS.md','ARCHITECTURE.md','REQUIREMENTS.md','PROJECT-STATUS.md']) and all((p/x).exists() for x in re.findall(r'\]\(([^)]+\.md)\)',(p/'README.md').read_text())))
print('15/15 local documentation checks; NOT a runtime or owner approval result')
