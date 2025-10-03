import Skeleton from '@mui/material/Skeleton';

const Simmer = () => {
    return (
        
            <div className='w-[240px] rounded-2xl'>
            {/* For other variants, adjust the size with `width` and `height` */}
            
            <Skeleton variant="rounded" width={240} height={150} />
            <Skeleton variant="text" className="w-[200px]" sx={{ fontSize: '1rem' }} />
            <Skeleton variant="text" className="w-[150px]" sx={{ fontSize: '1rem' }} />

            </div>
    )
}

export default Simmer